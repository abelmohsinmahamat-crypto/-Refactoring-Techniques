
import DiscountStrategy from "./DiscountStrategy.js";

/**
 * FixedDiscount
 * Applies a fixed amount discount.
 */
export default class FixedDiscount extends DiscountStrategy {
    constructor(amount) {
        super();

        if (!Number.isFinite(amount) || amount < 0) {
            throw new Error(
                "Discount amount must be a non-negative number."
            );
        }

        this.amount = amount;
    }

    calculateDiscount(subtotal) {
        return Math.min(this.amount, subtotal);
    }
}
