
import test from "node:test";
import assert from "node:assert/strict";

import Subject from "../src/observers/Subject.js";
import User from "../src/observers/User.js";
import ProductPriceService from "../src/services/ProductPriceService.js";

// Test 1 : création d'un Subject
test("Subject should start with zero observers", () => {
    const subject = new Subject();

    assert.equal(subject.getObserverCount(), 0);
});

// Test 2 : abonnement d'un observateur
test("Subject should subscribe an observer", () => {
    const subject = new Subject();
    const user = new User("Mohsin");

    subject.subscribe(user);

    assert.equal(subject.getObserverCount(), 1);
});

// Test 3 : refus d'un observateur invalide
test("Subject should reject an invalid observer", () => {
    const subject = new Subject();

    assert.throws(() => {
        subject.subscribe({});
    }, /Observer must implement update/);
});

// Test 4 : désabonnement d'un observateur
test("Subject should unsubscribe an observer", () => {
    const subject = new Subject();
    const user = new User("Ahmed");

    subject.subscribe(user);

    assert.equal(subject.unsubscribe(user), true);
    assert.equal(subject.getObserverCount(), 0);
});

// Test 5 : notification de tous les observateurs
test("Subject should notify all subscribed observers", () => {
    const subject = new Subject();

    const user1 = new User("Mohsin");
    const user2 = new User("Ahmed");

    subject.subscribe(user1);
    subject.subscribe(user2);

    subject.notify({
        productName: "Laptop",
        oldPrice: 800,
        newPrice: 700
    });

    assert.equal(user1.getNotifications().length, 1);
    assert.equal(user2.getNotifications().length, 1);
});

// Test 6 : notification lorsque le prix diminue
test("ProductPriceService should notify users when price decreases", () => {
    const subject = new Subject();
    const user = new User("Mohsin");

    subject.subscribe(user);

    const priceService = new ProductPriceService(subject);

    priceService.setInitialPrice("Laptop", 800);
    priceService.updateProductPrice("Laptop", 700);

    assert.equal(user.getNotifications().length, 1);

    assert.equal(
        user.getNotifications()[0].message,
        "Laptop: price decreased from 800 € to 700 €."
    );
});

// Test 7 : aucune notification lorsque le prix augmente
test("ProductPriceService should not notify users when price increases", () => {
    const subject = new Subject();
    const user = new User("Ahmed");

    subject.subscribe(user);

    const priceService = new ProductPriceService(subject);

    priceService.setInitialPrice("Laptop", 800);
    priceService.updateProductPrice("Laptop", 900);

    assert.equal(user.getNotifications().length, 0);
});

// Test 8 : aucune notification lorsque le prix reste identique
test("ProductPriceService should not notify users when price stays the same", () => {
    const subject = new Subject();
    const user = new User("Mohsin");

    subject.subscribe(user);

    const priceService = new ProductPriceService(subject);

    priceService.setInitialPrice("Laptop", 800);
    priceService.updateProductPrice("Laptop", 800);

    assert.equal(user.getNotifications().length, 0);
});
