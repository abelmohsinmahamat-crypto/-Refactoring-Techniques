
export default class ProductPriceService {
    constructor(subject) {
        if (!subject || typeof subject.notify !== "function") {
            throw new Error("A valid Subject is required.");
        }

        this.subject = subject;
        this.products = new Map();
    }

    setInitialPrice(productName, price) {
        this.validatePrice(productName, price);

        if (this.products.has(productName)) {
            throw new Error("Product already has an initial price.");
        }

        this.products.set(productName, price);
    }

    updateProductPrice(productName, newPrice) {
        this.validatePrice(productName, newPrice);

        if (!this.products.has(productName)) {
            throw new Error("Product not found.");
        }

        const oldPrice = this.products.get(productName);

        this.products.set(productName, newPrice);

        if (newPrice < oldPrice) {
            this.subject.notify({
                productName,
                oldPrice,
                newPrice
            });
        }

        return {
            productName,
            oldPrice,
            newPrice
        };
    }

    getProductPrice(productName) {
        if (!this.products.has(productName)) {
            throw new Error("Product not found.");
        }

        return this.products.get(productName);
    }

    validatePrice(productName, price) {
        if (!productName || typeof productName !== "string") {
            throw new Error("Product name is required.");
        }

        if (!Number.isFinite(price) || price < 0) {
            throw new Error("Price must be a non-negative number.");
        }
    }
}
