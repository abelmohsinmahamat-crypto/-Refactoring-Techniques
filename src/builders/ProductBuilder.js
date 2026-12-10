
import Product from "../models/Product.js";

export default class ProductBuilder {
    constructor() {
        this.name = undefined;
        this.price = undefined;
        this.quantity = 1;
        this.category = "General";
        this.description = "";
    }

    setName(name) {
        this.name = name;
        return this;
    }

    setPrice(price) {
        this.price = price;
        return this;
    }

    setQuantity(quantity) {
        this.quantity = quantity;
        return this;
    }

    setCategory(category) {
        this.category = category;
        return this;
    }

    setDescription(description) {
        this.description = description;
        return this;
    }

    build() {
        return new Product(
            this.name,
            this.price,
            this.quantity,
            this.category,
            this.description
        );
    }
}
