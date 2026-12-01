// Bestell-App


// startet beim Laden der Seite
function init() {
    renderCategoryLinks();
    renderDishes();
    renderBasket();
}


function renderCategoryLinks() {
    let linksHtml = '';
    for (let i = 0; i < myCategories.length; i++) {
        linksHtml += getCategoryLinkTemplate(myCategories[i]);
    }
    document.getElementById('categoryNav').innerHTML = linksHtml;
}


// alle Kategorien mit ihren Gerichten anzeigen
function renderDishes() {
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


// ganzen Warenkorb anzeigen
function renderBasket() {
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
            itemsHtml += getBasketItemTemplate(i, getBasketItemContentHtml(i));
        }
    }
    return itemsHtml;
}


// Gericht in den Warenkorb legen
function addToBasket(index) {
    myDishes[index].amount++;
    if (myDishes[index].amount > 1) {
        refreshBasketItem(index);
    } else if (countBasketDishes() === 1) {
        renderBasket();
    } else {
        document.getElementById('basketItems').innerHTML += getBasketItemTemplate(index, getBasketItemContentHtml(index));
        updateTotals();
    }
    updateAddButton(index);
}


function increaseAmount(index) {
    myDishes[index].amount++;
    refreshBasketItem(index);
    updateAddButton(index);
}


function decreaseAmount(index) {
    if (myDishes[index].amount > 1) {
        myDishes[index].amount--;
        refreshBasketItem(index);
        updateAddButton(index);
    }
}


// Gericht ganz aus dem Warenkorb nehmen
function deleteFromBasket(index) {
    myDishes[index].amount = 0;
    if (countBasketDishes() === 0) {
        renderBasket();
    } else {
        document.getElementById('basketItems').innerHTML = getBasketItemsHtml();
        updateTotals();
    }
    updateAddButton(index);
}


// nur eine Card neu anzeigen
function refreshBasketItem(index) {
    document.getElementById('basketItem' + index).innerHTML = getBasketItemContentHtml(index);
    updateTotals();
}


// Inhalt einer Card: bei Menge 1 Mülleimer statt Minus, ab 2 Mülleimer oben
function getBasketItemContentHtml(index) {
    let dish = myDishes[index];
    let decreaseHtml = getMinusButtonTemplate(index);
    let topDeleteHtml = getDeleteButtonTemplate(index, 'delete-top');
    if (dish.amount === 1) {
        decreaseHtml = getDeleteButtonTemplate(index, '');
        topDeleteHtml = '';
    }
    let amountControlHtml = getAmountControlTemplate(index, dish.amount, decreaseHtml);
    return getBasketItemContentTemplate(dish, topDeleteHtml, amountControlHtml, formatPrice(dish.price * dish.amount));
}


function updateTotals() {
    let subtotal = getSubtotal();
    let total = subtotal + deliveryFee;
    document.getElementById('subtotal').innerHTML = formatPrice(subtotal);
    document.getElementById('total').innerHTML = formatPrice(total);
    document.getElementById('buyButton').innerHTML = 'Buy now (' + formatPrice(total) + ')';
    updateBasketBadge();
}


// Preis mal Menge für alle Gerichte
function getSubtotal() {
    let subtotal = 0;
    for (let i = 0; i < myDishes.length; i++) {
        subtotal += myDishes[i].price * myDishes[i].amount;
    }
    return subtotal;
}


function countBasketDishes() {
    let count = 0;
    for (let i = 0; i < myDishes.length; i++) {
        if (myDishes[i].amount > 0) {
            count++;
        }
    }
    return count;
}


function countBasketPieces() {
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


function updateAddButton(index) {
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


// Testbestellung
function buyNow() {
    for (let i = 0; i < myDishes.length; i++) {
        myDishes[i].amount = 0;
        updateAddButton(i);
    }
    renderBasket();
    closeBasket();
    showConfirmation();
}


function showConfirmation() {
    document.getElementById('confirmation').classList.remove('d-none');
}


function hideConfirmation() {
    document.getElementById('confirmation').classList.add('d-none');
}


// Warenkorb auf dem Handy öffnen
function openBasket() {
    document.getElementById('basketWrapper').classList.add('basket-open');
    document.body.classList.add('no-scroll');
}


function closeBasket() {
    document.getElementById('basketWrapper').classList.remove('basket-open');
    document.body.classList.remove('no-scroll');
}


// 16.9 wird zu 16,90 €
function formatPrice(price) {
    return price.toFixed(2).replace('.', ',') + ' €';
}
