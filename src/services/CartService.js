
/**
 * CartService
 * Coordinates shopping cart operations.
 */
export default class CartService {
    constructor(cart, discountService) {
        this.cart = cart;
        this.discountService = discountService;
    }

    addProduct(product) {
        this.cart.addProduct(product);
    }

    removeProduct(productName) {
        return this.cart.removeProduct(productName);
    }

    getCartProducts() {
        return this.cart.getProducts();
    }

    getCartSummary() {
        const subtotal = this.cart.calculateSubtotal();
        const discount = this.discountService.calculateDiscount(subtotal);
        const total = this.discountService.calculateFinalTotal(subtotal);

        return {
            itemCount: this.cart.getItemCount(),
            subtotal,
            discount,
            total
        };
    }

    clearCart() {
        this.cart.clear();
    }
}
