# RAPPORT FINAL – SHOPPING CART REFACTORING

## 1. Présentation du projet

**Nom du projet :** Shopping Cart Refactoring  
**Technologie principale :** JavaScript (Node.js)  
**Type de projet :** Application de gestion de panier d'achat  
**Architecture :** Modulaire avec ES Modules

Ce projet consiste à concevoir et refactoriser une application de panier d'achat en JavaScript. L'objectif principal est d'améliorer la qualité du code en appliquant les principes de modularité, de réutilisabilité, de maintenabilité et les design patterns.

## 2. Objectifs du projet

Les principaux objectifs sont :

- Organiser le code en modules indépendants.
- Utiliser les ES Modules (`import` et `export`).
- Séparer les responsabilités entre les différentes classes et services.
- Implémenter plusieurs design patterns.
- Réduire la duplication du code.
- Faciliter les tests et les évolutions futures.
- Garantir le bon fonctionnement des fonctionnalités du panier.

## 3. Architecture du projet

Le projet est organisé selon une architecture modulaire :

```text
shopping-cart-refactoring/
├── src/
│   ├── index.js
│   ├── testModules.js
│   ├── builders/
│   │   └── ProductBuilder.js
│   ├── models/
│   │   ├── Cart.js
│   │   └── Product.js
│   ├── observers/
│   │   ├── PriceObserver.js
│   │   ├── Subject.js
│   │   └── User.js
│   ├── services/
│   │   ├── CartService.js
│   │   ├── DiscountService.js
│   │   └── ProductPriceService.js
│   ├── strategies/
│   │   ├── DiscountStrategy.js
│   │   ├── FixedDiscount.js
│   │   └── PercentageDiscount.js
│   └── utils/
│       └── priceFormatter.js
└── tests/
    ├── cartRefactoring.test.js
    ├── DiscountStrategy.test.js
    ├── Observer.test.js
    ├── Product.test.js
    ├── ProductBuilder.test.js
    └── setup.test.js
```

## 4. Design Patterns implémentés

### 4.1 Builder Pattern

Le pattern Builder est utilisé pour construire des objets Product progressivement, avec une meilleure lisibilité et une initialisation structurée.

### 4.2 Strategy Pattern

Le pattern Strategy permet de gérer différentes méthodes de réduction sans modifier directement la logique principale du panier.

Les stratégies implémentées comprennent :

- FixedDiscount : applique une réduction fixe.
- PercentageDiscount : applique une réduction en pourcentage.

### 4.3 Observer Pattern

Le pattern Observer permet de notifier les observateurs lorsqu'un événement ou un changement de prix se produit.

Les composants concernés comprennent Subject, PriceObserver et User.

## 5. Fonctionnalités réalisées

- Création et gestion des produits.
- Construction des produits avec ProductBuilder.
- Gestion du panier d'achat.
- Calcul du sous-total.
- Application des réductions.
- Calcul du montant final.
- Formatage des prix en euros.
- Notification des observateurs.
- Organisation du code en modules réutilisables.

## 6. Résultats de l'exécution

L'application a été exécutée avec succès à l'aide de la commande :

```bash
npm start
```

Résultat obtenu :

```text
SHOPPING CART

Laptop - Price: 800.00 € - Quantity: 1
Mouse - Price: 25.00 € - Quantity: 2
Keyboard - Price: 50.00 € - Quantity: 1

CART SUMMARY

Items: 4
Subtotal: 900.00 €
Discount: 90.00 €
Final total: 810.00 €
```

Le résultat confirme que le panier calcule correctement le sous-total, la réduction de 10 % et le montant final.

## 7. Tests et qualité du code

Les vérifications suivantes ont été réalisées :

| Vérification | Résultat |
|---|---|
| ESLint (`npm run lint`) | Réussi |
| Tests automatisés (`npm test`) | 33 tests réussis |
| Tests échoués | 0 |
| Exécution (`npm start`) | Réussie |

Les tests couvrent notamment les produits, le ProductBuilder, les stratégies de réduction, le système Observer et les fonctionnalités du panier.

## 8. Bonnes pratiques appliquées

- Séparation des responsabilités.
- Modularité avec ES Modules.
- Réutilisation des composants.
- Utilisation des design patterns.
- Organisation des tests automatisés.
- Vérification de la qualité du code avec ESLint.
- Utilisation de services pour isoler la logique métier.

## 9. Conclusion

Le projet Shopping Cart Refactoring a permis de mettre en pratique les concepts fondamentaux de la conception logicielle en JavaScript.

L'utilisation des patterns Builder, Strategy et Observer a contribué à rendre l'application plus structurée, réutilisable et facile à maintenir.

Les résultats des vérifications confirment que le projet fonctionne correctement : ESLint ne signale aucune erreur, les 33 tests automatisés réussissent et l'application s'exécute normalement.

Ce travail constitue une mise en pratique des principes de refactorisation, de modularité et d'amélioration continue du code.

**Statut final : PROJET TERMINÉ ET TESTÉ.**