
import test from "node:test";
import assert from "node:assert/strict";

import { formatPrice } from "../src/utils/priceFormatter.js";

test("formatPrice should format a price with two decimal places", () => {
    assert.equal(formatPrice(99.9), "99.90 €");
});

test("formatPrice should format an integer price", () => {
    assert.equal(formatPrice(100), "100.00 €");
});
