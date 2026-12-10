
import Product from "./models/Product.js";
import Cart from "./models/Cart.js";

import CartService from "./services/CartService.js";
import DiscountService from "./services/DiscountService.js";

import { formatPrice } from "./utils/priceFormatter.js";
import PercentageDiscount from "./strategies/PercentageDiscount.js";


// Initialize application components
const cart = new Cart();
const discountService = new DiscountService(
    new PercentageDiscount(10)
);

const cartService = new CartService(
    cart,
    discountService
);

// Create products
const laptop = new Product("Laptop", 800, 1);
const mouse = new Product("Mouse", 25, 2);
const keyboard = new Product("Keyboard", 50, 1);

// Add products to cart
cartService.addProduct(laptop);
cartService.addProduct(mouse);
cartService.addProduct(keyboard);

// Display cart
console.log("\nSHOPPING CART");

cartService.getCartProducts().forEach(product => {
    console.log(
        `${product.name} - Price: ${formatPrice(product.price)} - Quantity: ${product.quantity}`
    );
});

// Display cart summary
const summary = cartService.getCartSummary();

console.log("\nCART SUMMARY");
console.log("Items:", summary.itemCount);
console.log("Subtotal:", formatPrice(summary.subtotal));
console.log("Discount:", formatPrice(summary.discount));
console.log("Final total:", formatPrice(summary.total));
