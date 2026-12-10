
export default class Subject {
    constructor() {
        this.observers = new Set();
    }

    subscribe(observer) {
        if (!observer || typeof observer.update !== "function") {
            throw new Error("Observer must implement update().");
        }

        this.observers.add(observer);
    }

    unsubscribe(observer) {
        return this.observers.delete(observer);
    }

    notify(data) {
        this.observers.forEach(observer => {
            observer.update(data);
        });
    }

    getObserverCount() {
        return this.observers.size;
    }
}
