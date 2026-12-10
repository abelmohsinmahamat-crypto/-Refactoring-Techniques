
# Refactoring History

## Iteration 1 - Initial Refactoring

### Changes
- Renamed variables with meaningful names.
- Extracted calculateSubtotal().
- Removed duplicated calculation logic.
- Simplified calculations using reduce().
- Separated cart display and summary responsibilities.
- Exported calculation functions for testing.

### Clean Code Principles
- DRY
- KISS
- Readability
- Separation of Concerns

### Validation
- Automated tests executed.
- Original cart behavior preserved.

## Iteration 2 - Modular Architecture

### Changes
- Created Product model.
- Created Cart model.
- Encapsulated cart products using private fields.
- Created CartService.
- Created DiscountService.
- Applied dependency injection.
- Separated business logic from application entry point.
- Added unit tests for Product and CartService.

### Clean Code Principles
- Single Responsibility Principle (SRP)
- Encapsulation
- Separation of Concerns
- Dependency Injection
- Reusability

### Validation
- Product tests passed.
- Cart tests passed.
- Discount tests passed.
- Application startup verified.
## Iteration 3 – Strategy Design Pattern

### Modifications
- Création de DiscountStrategy.
- Ajout de PercentageDiscount.
- Ajout de FixedDiscount.
- Ajout de NoDiscount.
- Refactorisation de DiscountService pour accepter différentes stratégies.

### Avantages
- Flexibilité dans le calcul des remises.
- Réduction du couplage.
- Respect du principe Open/Closed.
- Facilité d'ajout de nouvelles stratégies.

## Iteration 4 – Observer Design Pattern

### Modifications
- Création de Subject.js pour gérer les observateurs.
- Création de PriceObserver.js comme abstraction.
- Création de User.js comme observateur concret.
- Création de ProductPriceService.js pour surveiller les prix.
- Ajout des notifications automatiques en cas de baisse de prix.
- Ajout de 8 tests automatisés.

### Avantages
- Communication faiblement couplée.
- Notifications automatiques.
- Gestion dynamique des abonnements.
- Meilleure modularité et maintenabilité.

## Iteration 5 – Builder Design Pattern

### Modifications
- Création de ProductBuilder.js.
- Ajout de la construction progressive des produits.
- Ajout des méthodes setName(), setPrice(), setQuantity().
- Ajout des méthodes setCategory() et setDescription().
- Ajout de la méthode build().
- Extension du modèle Product.js.
- Ajout de 8 tests automatisés.

### Avantages
- Construction flexible des objets.
- Meilleure lisibilité du code.
- Séparation entre construction et représentation.
- Centralisation des validations.
- Facilité d'ajout de nouvelles propriétés.
