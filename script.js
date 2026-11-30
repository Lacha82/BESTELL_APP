// Ablauf der Bestell-App. Daten: scripts/db.js (myDishes, myCategories, deliveryFee), HTML: scripts/template.js

let confirmationTimeout;


function init() {                                               // wird beim Laden der Seite aufgerufen (<body onload="init()">)
    renderCategoryLinks();
    renderDishes();
    renderBasket();
}


function renderCategoryLinks() {                                // Kategorie-Slider mit Sprung zur Sektion
    let linksHtml = '';
    for (let i = 0; i < myCategories.length; i++) {
        linksHtml += getCategoryLinkTemplate(myCategories[i]);
    }
    document.getElementById('categoryNav').innerHTML = linksHtml;
}


function renderDishes() {                                       // erst alles sammeln, dann einmal ins DOM schreiben
    let dishesHtml = '';
    for (let i = 0; i < myCategories.length; i++) {
        let category = myCategories[i];
        dishesHtml += getCategoryTemplate(category, getDishesOfCategory(category.name));
    }
    document.getElementById('dishes').innerHTML = dishesHtml;
}


function getDishesOfCategory(categoryName) {
    let dishesHtml = '';
    for (let i = 0; i < myDishes.length; i++) {
        if (myDishes[i].category === categoryName) {
            dishesHtml += getDishTemplate(i);
        }
    }
    return dishesHtml;
}


function renderBasket() {                                       // ganzer Warenkorb: beim Start, beim ersten Gericht und wenn er leer wird
    let contentRef = document.getElementById('basketContent');
    if (countBasketDishes() === 0) {
        contentRef.innerHTML = getEmptyBasketTemplate();
    } else {
        contentRef.innerHTML = getFilledBasketTemplate(getBasketItemsHtml());
        updateTotals();
    }
    updateBasketBadge();
}


function getBasketItemsHtml() {
    let itemsHtml = '';
    for (let i = 0; i < myDishes.length; i++) {
        if (myDishes[i].amount > 0) {
            itemsHtml += getBasketItemTemplate(i);
        }
    }
    return itemsHtml;
}


function addToBasket(index) {                                   // Klick auf "Add to basket"
    myDishes[index].amount++;
    if (myDishes[index].amount > 1) {
        refreshBasketItem(index);
    } else if (countBasketDishes() === 1) {
        renderBasket();
    } else {
        document.getElementById('basketItems').innerHTML += getBasketItemTemplate(index);
        updateTotals();
    }
    updateAddButton(index);
}


function increaseAmount(index) {
    myDishes[index].amount++;
    refreshBasketItem(index);
    updateAddButton(index);
}


function decreaseAmount(index) {                                // nie unter 1, auf 0 geht es nur über den Mülleimer
    if (myDishes[index].amount > 1) {
        myDishes[index].amount--;
        refreshBasketItem(index);
        updateAddButton(index);
    }
}


function deleteFromBasket(index) {
    myDishes[index].amount = 0;
    if (countBasketDishes() === 0) {
        renderBasket();
    } else {
        document.getElementById('basketItem' + index).remove();
        updateTotals();
    }
    updateAddButton(index);
}


function refreshBasketItem(index) {                             // nur diese eine Card neu, dann die Summen
    document.getElementById('basketItem' + index).innerHTML = getBasketItemContentTemplate(index);
    updateTotals();
}


function updateTotals() {
    let subtotal = getSubtotal();
    let total = subtotal + deliveryFee;
    document.getElementById('subtotal').innerHTML = formatPrice(subtotal);
    document.getElementById('total').innerHTML = formatPrice(total);
    document.getElementById('buyButton').innerHTML = 'Buy now (' + formatPrice(total) + ')';
    updateBasketBadge();
}


function getSubtotal() {                                        // Menge × Preis für alle Gerichte
    let subtotal = 0;
    for (let i = 0; i < myDishes.length; i++) {
        subtotal += myDishes[i].price * myDishes[i].amount;
    }
    return subtotal;
}


function countBasketDishes() {                                  // wie viele verschiedene Gerichte (Cards) im Warenkorb liegen
    let count = 0;
    for (let i = 0; i < myDishes.length; i++) {
        if (myDishes[i].amount > 0) {
            count++;
        }
    }
    return count;
}


function countBasketPieces() {                                  // wie viele Teile insgesamt (Zahl am Warenkorb-Button)
    let pieces = 0;
    for (let i = 0; i < myDishes.length; i++) {
        pieces += myDishes[i].amount;
    }
    return pieces;
}


function updateBasketBadge() {
    let badgeRef = document.getElementById('basketBadge');
    let pieces = countBasketPieces();
    badgeRef.innerHTML = pieces;
    if (pieces > 0) {
        badgeRef.classList.remove('d-none');
    } else {
        badgeRef.classList.add('d-none');
    }
}


function updateAddButton(index) {                               // "Add to basket" oder "Added 2"
    let buttonRef = document.getElementById('addButton' + index);
    buttonRef.innerHTML = getAddButtonLabel(index);
    if (myDishes[index].amount > 0) {
        buttonRef.classList.add('dish-button-added');
    } else {
        buttonRef.classList.remove('dish-button-added');
    }
}


function getAddButtonLabel(index) {
    if (myDishes[index].amount > 0) {
        return 'Added ' + myDishes[index].amount;
    }
    return 'Add to basket';
}


function buyNow() {                                             // Testbestellung: Warenkorb leeren, Meldung zeigen
    for (let i = 0; i < myDishes.length; i++) {
        myDishes[i].amount = 0;
        updateAddButton(i);
    }
    renderBasket();
    closeBasket();
    showConfirmation();
}


function showConfirmation() {                                   // eigene Meldung statt Browser-Hinweisfenster, verschwindet nach 4 Sekunden
    document.getElementById('confirmation').classList.remove('d-none');
    clearTimeout(confirmationTimeout);
    confirmationTimeout = setTimeout(hideConfirmation, 4000);
}


function hideConfirmation() {
    clearTimeout(confirmationTimeout);
    document.getElementById('confirmation').classList.add('d-none');
}


function openBasket() {                                         // Handy und Tablet: Warenkorb als Overlay, Seite dahinter steht still
    document.getElementById('basketWrapper').classList.add('basket-open');
    document.body.classList.add('no-scroll');
}


function closeBasket() {
    document.getElementById('basketWrapper').classList.remove('basket-open');
    document.body.classList.remove('no-scroll');
}


function formatPrice(price) {                                   // 16.9 → "16,90 €"
    return price.toFixed(2).replace('.', ',') + ' €';
}
