
import PriceObserver from "./PriceObserver.js";

export default class User extends PriceObserver {
    constructor(name) {
        super();

        if (!name || typeof name !== "string") {
            throw new Error("User name is required.");
        }

        this.name = name;
        this.notifications = [];
    }

    update(data) {
        const notification = {
            user: this.name,
            message: `${data.productName}: price decreased from ${data.oldPrice} € to ${data.newPrice} €.`
        };

        this.notifications.push(notification);
    }

    getNotifications() {
        return [...this.notifications];
    }
}
