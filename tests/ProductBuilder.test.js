
import test from "node:test";
import assert from "node:assert/strict";

import ProductBuilder from "../src/builders/ProductBuilder.js";

// Test 1 : construction d'un produit
test("ProductBuilder should build a valid product", () => {
    const product = new ProductBuilder()
        .setName("Laptop")
        .setPrice(800)
        .build();

    assert.equal(product.name, "Laptop");
    assert.equal(product.price, 800);
});

// Test 2 : configuration du nom
test("ProductBuilder should set the product name", () => {
    const product = new ProductBuilder()
        .setName("Mouse")
        .setPrice(25)
        .build();

    assert.equal(product.name, "Mouse");
});

// Test 3 : configuration du prix
test("ProductBuilder should set the product price", () => {
    const product = new ProductBuilder()
        .setName("Keyboard")
        .setPrice(50)
        .build();

    assert.equal(product.price, 50);
});

// Test 4 : valeurs par défaut
test("ProductBuilder should use default values", () => {
    const product = new ProductBuilder()
        .setName("Monitor")
        .setPrice(200)
        .build();

    assert.equal(product.quantity, 1);
    assert.equal(product.category, "General");
    assert.equal(product.description, "");
});

// Test 5 : chaînage des méthodes
test("ProductBuilder should support method chaining", () => {
    const product = new ProductBuilder()
        .setName("Laptop")
        .setPrice(800)
        .setQuantity(2)
        .setCategory("Electronics")
        .setDescription("High-performance laptop")
        .build();

    assert.equal(product.name, "Laptop");
    assert.equal(product.price, 800);
    assert.equal(product.quantity, 2);
    assert.equal(product.category, "Electronics");
    assert.equal(product.description, "High-performance laptop");
    assert.equal(product.getSubtotal(), 1600);
});

// Test 6 : nom obligatoire
test("ProductBuilder should reject a missing product name", () => {
    assert.throws(() => {
        new ProductBuilder()
            .setPrice(800)
            .build();
    }, /Product name is required/);
});

// Test 7 : prix obligatoire
test("ProductBuilder should reject a missing product price", () => {
    assert.throws(() => {
        new ProductBuilder()
            .setName("Laptop")
            .build();
    }, /Product price must be a valid positive number/);
});

// Test 8 : prix invalide
test("ProductBuilder should reject a negative price", () => {
    assert.throws(() => {
        new ProductBuilder()
            .setName("Laptop")
            .setPrice(-100)
            .build();
    }, /Product price must be a valid positive number/);
});
