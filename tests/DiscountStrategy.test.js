
import test from "node:test";
import assert from "node:assert/strict";

import PercentageDiscount from "../src/strategies/PercentageDiscount.js";
import FixedDiscount from "../src/strategies/FixedDiscount.js";
import NoDiscount from "../src/strategies/NoDiscount.js";

import DiscountService from "../src/services/DiscountService.js";

test("PercentageDiscount should calculate 10% correctly", () => {
    const strategy = new PercentageDiscount(10);

    assert.equal(strategy.calculateDiscount(900), 90);
});

test("FixedDiscount should calculate a fixed discount", () => {
    const strategy = new FixedDiscount(50);

    assert.equal(strategy.calculateDiscount(900), 50);
});

test("FixedDiscount should not exceed the subtotal", () => {
    const strategy = new FixedDiscount(1000);

    assert.equal(strategy.calculateDiscount(900), 900);
});

test("NoDiscount should return zero", () => {
    const strategy = new NoDiscount();

    assert.equal(strategy.calculateDiscount(900), 0);
});

test("DiscountService should change strategy dynamically", () => {
    const service = new DiscountService(
        new PercentageDiscount(10)
    );

    assert.equal(service.calculateFinalTotal(900), 810);

    service.setStrategy(new FixedDiscount(50));

    assert.equal(service.calculateFinalTotal(900), 850);

    service.setStrategy(new NoDiscount());

    assert.equal(service.calculateFinalTotal(900), 900);
});

test("PercentageDiscount should reject invalid percentages", () => {
    assert.throws(
        () => new PercentageDiscount(150),
        /Percentage must be/
    );
});

test("DiscountService should reject an invalid strategy", () => {
    const service = new DiscountService(
    new PercentageDiscount(10)
);

    assert.throws(
        () => service.setStrategy({}),
        /Invalid discount strategy/
    );
});
