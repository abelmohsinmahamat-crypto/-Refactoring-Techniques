
export default class Product {
    constructor(
        name,
        price,
        quantity = 1,
        category = "General",
        description = ""
    ) {
        if (!name || typeof name !== "string") {
            throw new Error("Product name is required.");
        }

        if (!Number.isFinite(price) || price < 0) {
            throw new Error("Product price must be a valid positive number.");
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            throw new Error("Quantity must be a positive integer.");
        }

        if (typeof category !== "string" || !category.trim()) {
            throw new Error("Product category must be a valid string.");
        }

        if (typeof description !== "string") {
            throw new Error("Product description must be a string.");
        }

        this.name = name;
        this.price = price;
        this.quantity = quantity;
        this.category = category;
        this.description = description;
    }

    getSubtotal() {
        return this.price * this.quantity;
    }
}
