// Gerichte aus der Figma-Vorlage "BestellApp" (BurgerHouse). Preis als Number.
// "amount" = wie oft das Gericht im Warenkorb liegt (Start 0, nie unter 0).

let myDishes = [
    {
        "name": "Veggie mushroom black burger",
        "price": 16.90,
        "description": "Mixed green salad, Tomatoes, Edamame, Mushrooms",
        "category": "Burger & Sandwiches",
        "image": "./assets/img/dishes/veggie-mushroom-black-burger.jpg",
        "amount": 0
    },
    {
        "name": "All meat burger",
        "price": 15.90,
        "description": "Beef, Bacon, Dill pickles, Smoked cheese, Ketchup, BBQ sauce",
        "category": "Burger & Sandwiches",
        "image": "./assets/img/dishes/all-meat-burger.jpg",
        "amount": 0
    },
    {
        "name": "Beef red burger",
        "price": 14.90,
        "description": "Beef, Cheese, Tomatoes, Lettuce, Onion",
        "category": "Burger & Sandwiches",
        "image": "./assets/img/dishes/beef-red-burger.jpg",
        "amount": 0
    },
    {
        "name": "Big chicken burger",
        "price": 15.90,
        "description": "Chicken, Cheese, Tomatoes, Lettuce, Onion, Bell pepper",
        "category": "Burger & Sandwiches",
        "image": "./assets/img/dishes/big-chicken-burger.jpg",
        "amount": 0
    },
    {
        "name": "Pizza Margherita",
        "price": 11.90,
        "description": "Tomato Sauce, Mozzarella",
        "category": "Pizza",
        "image": "./assets/img/dishes/pizza-margherita.jpg",
        "amount": 0
    },
    {
        "name": "Pizza Chorizo",
        "price": 13.90,
        "description": "Tomato slices, Mozzarella, Chorizo",
        "category": "Pizza",
        "image": "./assets/img/dishes/pizza-chorizo.jpg",
        "amount": 0
    },
    {
        "name": "Funghi",
        "price": 12.90,
        "description": "Red onion, Olives, Button Mushrooms, Mozzarella",
        "category": "Pizza",
        "image": "./assets/img/dishes/funghi.jpg",
        "amount": 0
    },
    {
        "name": "Quattro Formaggi with Chicken",
        "price": 15.90,
        "description": "Chicken, Mozzarella, Gorgonzola, Fontina, Parmigiano Reggiano",
        "category": "Pizza",
        "image": "./assets/img/dishes/quattro-formaggi-with-chicken.jpg",
        "amount": 0
    },
    {
        "name": "Warm beef arugula salad",
        "price": 16.90,
        "description": "Beef, Arugula, Field salad, Greek feta, Cherry tomatoes, Sun-dried Tomatoes, Balsamic-vinegar dressing",
        "category": "Salad",
        "image": "./assets/img/dishes/warm-beef-arugula-salad.jpg",
        "amount": 0
    },
    {
        "name": "Mini green Salad",
        "price": 7.90,
        "description": "Green salad, Cucumber, Carrots, Parsley, Radishes",
        "category": "Salad",
        "image": "./assets/img/dishes/mini-green-salad.jpg",
        "amount": 0
    },
    {
        "name": "Green Salad with sea food",
        "price": 16.90,
        "description": "Mixed greens, Cherry tomatoes, Red onion, Mussels, Squid rings, Shrimp, Dijon mustard-lemon dressing with dill",
        "category": "Salad",
        "image": "./assets/img/dishes/green-salad-with-sea-food.jpg",
        "amount": 0
    },
    {
        "name": "Vegan green salad with tofu",
        "price": 14.90,
        "description": "Green salad, Cherry tomatoes, Cucumber, Baby spinach, Edamame, Radishes, Bittercress, Tofu, Peanuts",
        "category": "Salad",
        "image": "./assets/img/dishes/vegan-green-salad-with-tofu.jpg",
        "amount": 0
    }
];


// Kategorien in der Reihenfolge der Seite. "id" ist das Sprungziel für die Kategorie-Links,
// "shortName" steht auf dem Handy im Balken (Figma).
let myCategories = [
    {
        "name": "Burger & Sandwiches",
        "shortName": "Burger",
        "note": "",
        "id": "burger",
        "image": "./assets/img/categories/burger.png"
    },
    {
        "name": "Pizza",
        "shortName": "Pizza",
        "note": "(30cm)",
        "id": "pizza",
        "image": "./assets/img/categories/pizza.png"
    },
    {
        "name": "Salad",
        "shortName": "Salad",
        "note": "",
        "id": "salad",
        "image": "./assets/img/categories/salad.png"
    }
];

let deliveryFee = 4.99;
