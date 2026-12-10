
import test from "node:test";
import assert from "node:assert/strict";

import Product from "../src/models/Product.js";
import Cart from "../src/models/Cart.js";
import CartService from "../src/services/CartService.js";
import DiscountService from "../src/services/DiscountService.js";
import PercentageDiscount from "../src/strategies/PercentageDiscount.js";

test("Cart should calculate the correct subtotal", () => {
    const cart = new Cart();

    cart.addProduct(new Product("Laptop", 800, 1));
    cart.addProduct(new Product("Mouse", 25, 2));

    assert.equal(cart.calculateSubtotal(), 850);
});

test("Cart should remove a product", () => {
    const cart = new Cart();

    cart.addProduct(new Product("Laptop", 800));

    assert.equal(cart.removeProduct("Laptop"), true);
    assert.equal(cart.getProducts().length, 0);
});

test("DiscountService should apply a 10% discount", () => {
    const service = new DiscountService(
        new PercentageDiscount(10)
    );

    assert.equal(service.calculateFinalTotal(900), 810);
});

test("CartService should return a complete cart summary", () => {
    const cart = new Cart();

    const discountService = new DiscountService(
        new PercentageDiscount(10)
    );

    const cartService = new CartService(cart, discountService);

    cartService.addProduct(new Product("Laptop", 800));
    cartService.addProduct(new Product("Mouse", 25, 2));

    assert.deepEqual(cartService.getCartSummary(), {
        itemCount: 3,
        subtotal: 850,
        discount: 85,
        total: 765
    });
});
