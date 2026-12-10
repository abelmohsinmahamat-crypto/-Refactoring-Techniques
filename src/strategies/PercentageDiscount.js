
import DiscountStrategy from "./DiscountStrategy.js";

/**
 * PercentageDiscount
 * Applies a percentage-based discount.
 */
export default class PercentageDiscount extends DiscountStrategy {
    constructor(percentage) {
        super();

        if (
            !Number.isFinite(percentage) ||
            percentage < 0 ||
            percentage > 100
        ) {
            throw new Error(
                "Percentage must be between 0 and 100."
            );
        }

        this.percentage = percentage;
    }

    calculateDiscount(subtotal) {
        return subtotal * this.percentage / 100;
    }
}
