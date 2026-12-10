
// Initial version - Shopping Cart
// This code intentionally contains code smells.

let cart = [];
let discount = 0;

function addProduct(name, price, quantity) {
    cart.push({
        name: name,
        price: price,
        quantity: quantity
    });
}

function calculateTotal() {
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].price * cart[i].quantity;
    }

    return total;
}

function applyDiscount() {
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price * cart[i].quantity;
    }

    if (discount > 0) {
        total = total - (total * discount / 100);
    }

    return total;
}

function displayCart() {
    console.log("SHOPPING CART");

    for (let i = 0; i < cart.length; i++) {
        console.log(
            cart[i].name +
            " - Price: " + cart[i].price +
            " - Quantity: " + cart[i].quantity
        );
    }

    console.log("Total: " + calculateTotal());
    console.log("Total after discount: " + applyDiscount());
}

// Test data
addProduct("Laptop", 800, 1);
addProduct("Mouse", 25, 2);
addProduct("Keyboard", 50, 1);

discount = 10;

displayCart();
