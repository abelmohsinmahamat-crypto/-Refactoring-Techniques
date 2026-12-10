
/**
 * Cart Model
 * Manages products inside the shopping cart.
 */
export default class Cart {
    #products = [];

    addProduct(product) {
        this.#products.push(product);
    }

    removeProduct(productName) {
        const initialLength = this.#products.length;

        this.#products = this.#products.filter(
            product => product.name !== productName
        );

        return this.#products.length < initialLength;
    }

    getProducts() {
        return [...this.#products];
    }

    getItemCount() {
        return this.#products.reduce(
            (count, product) => count + product.quantity,
            0
        );
    }

    calculateSubtotal() {
        return this.#products.reduce(
            (total, product) => total + product.getSubtotal(),
            0
        );
    }

    clear() {
        this.#products = [];
    }
}
