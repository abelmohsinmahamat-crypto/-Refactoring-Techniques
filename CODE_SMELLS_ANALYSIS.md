
# Code Smells Analysis
## Project: Shopping Cart Refactoring

### 1. Global Variables
Variables cart and discount are declared globally.
Problem: Any function can modify them unexpectedly.
Solution: Encapsulate data inside a Cart class.

### 2. Code Duplication
The total calculation is repeated in calculateTotal()
and applyDiscount().
Problem: Duplicate logic increases maintenance costs.
Solution: Extract a reusable calculateSubtotal() method.

### 3. Long Methods
displayCart() handles several responsibilities.
Problem: Difficult to test and maintain.
Solution: Extract display operations into smaller methods.

### 4. Poor Naming
Some function and variable names are not sufficiently descriptive.
Problem: Reduces readability.
Solution: Use clear and meaningful names.

### 5. Tight Coupling
Functions directly depend on global variables.
Problem: Changes can affect several parts of the application.
Solution: Use independent classes and dependency injection.

### 6. Lack of Encapsulation
Cart data can be modified from anywhere.
Problem: Business rules are not protected.
Solution: Control access to cart data through methods.

### 7. Lack of Modularity
All business logic is located in one file.
Problem: Difficult to reuse and extend.
Solution: Separate models, services and utilities.

## Conclusion
The initial application works, but its architecture
is difficult to maintain and extend.

Progressive refactoring will improve readability,
reusability, testability and maintainability.
