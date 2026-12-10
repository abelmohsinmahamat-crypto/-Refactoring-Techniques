
import NoDiscount from "../strategies/NoDiscount.js";

/**
 * DiscountService
 * Uses a discount strategy to calculate discounts.
 */
export default class DiscountService {
    constructor(strategy = new NoDiscount()) {
        this.setStrategy(strategy);
    }

    setStrategy(strategy) {
        if (
            !strategy ||
            typeof strategy.calculateDiscount !== "function"
        ) {
            throw new Error("Invalid discount strategy.");
        }

        this.strategy = strategy;
    }

    calculateDiscount(subtotal) {
        if (!Number.isFinite(subtotal) || subtotal < 0) {
            throw new Error("Subtotal must be a non-negative number.");
        }

        return this.strategy.calculateDiscount(subtotal);
    }

    calculateFinalTotal(subtotal) {
        return subtotal - this.calculateDiscount(subtotal);
    }
}
