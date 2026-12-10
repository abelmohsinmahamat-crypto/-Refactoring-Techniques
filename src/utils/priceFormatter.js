
/**
 * Format a price with two decimal places.
 * @param {number} price
 * @returns {string}
 */
export function formatPrice(price) {
    return `${price.toFixed(2)} €`;
}
