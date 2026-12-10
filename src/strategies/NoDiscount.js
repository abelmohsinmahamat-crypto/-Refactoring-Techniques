import DiscountStrategy from "./DiscountStrategy.js";

export default class NoDiscount extends DiscountStrategy {
    calculateDiscount() {
        return 0;
    }
}