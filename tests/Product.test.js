
import test from "node:test";
import assert from "node:assert/strict";

import Product from "../src/models/Product.js";

test("Product should be created correctly", () => {
    const product = new Product("Laptop", 800, 1);

    assert.equal(product.name, "Laptop");
    assert.equal(product.price, 800);
    assert.equal(product.quantity, 1);
});

test("Product should calculate its subtotal", () => {
    const product = new Product("Mouse", 25, 2);

    assert.equal(product.getSubtotal(), 50);
});

test("Product should reject a negative price", () => {
    assert.throws(
        () => new Product("Laptop", -100),
        /Product price must be/
    );
});

test("Product should reject an invalid quantity", () => {
    assert.throws(
        () => new Product("Laptop", 800, 0),
        /Quantity must be/
    );
});
