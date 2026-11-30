// HTML-Templates: jede Funktion gibt nur HTML zurück


function getCategoryLinkTemplate(category) {                    // ein Link im Kategorie-Slider
    return /*html*/ `
        <a class="category-link" href="#${category.id}">
            <img src="${category.image}" alt="">
            <span>${category.name}</span>
        </a>`;
}


function getCategoryTemplate(category, dishesHtml) {             // Kategorie: Sprungpunkt, Balken und ihre Gerichte
    return /*html*/ `
        <section class="category">
            <div id="${category.id}" class="category-anchor"></div>
            ${getCategoryHeaderTemplate(category)}
            ${dishesHtml}
        </section>`;
}


function getCategoryHeaderTemplate(category) {                  // oranger Balken mit Bild, langem und kurzem Namen
    return /*html*/ `
        <div class="category-header">
            <img class="category-image" src="${category.image}" alt="">
            <h2 class="category-title">
                <span class="category-name">${category.name}</span>
                <span class="category-short-name">${category.shortName}</span>
                <span class="category-note">${category.note}</span>
            </h2>
        </div>`;
}


function getDishTemplate(index) {                               // Bootstrap: horizontale Karte (Bild links, Text rechts)
    return /*html*/ `
        <article class="card dish-card">
            <div class="row g-0">
                <div class="col-sm-4">
                    <img class="dish-image" src="${myDishes[index].image}" alt="${myDishes[index].name}">
                </div>
                <div class="col-sm-8">
                    ${getDishInfoTemplate(index)}
                </div>
            </div>
        </article>`;
}


function getDishInfoTemplate(index) {                           // Preis steht zweimal: oben (Desktop) und unten (Handy)
    let dish = myDishes[index];
    return /*html*/ `
        <div class="card-body dish-body">
            <div class="dish-head">
                <h3 class="card-title dish-name">${dish.name}</h3>
                <span class="dish-price dish-price-top">${formatPrice(dish.price)}</span>
            </div>
            <p class="card-text dish-description">${dish.description}</p>
            ${getDishFooterTemplate(index)}
        </div>`;
}


function getDishFooterTemplate(index) {
    return /*html*/ `
        <div class="dish-footer">
            <span class="dish-price dish-price-bottom">${formatPrice(myDishes[index].price)}</span>
            <button id="addButton${index}" class="dish-button" onclick="addToBasket(${index})">${getAddButtonLabel(index)}</button>
        </div>`;
}


function getEmptyBasketTemplate() {
    return /*html*/ `
        <div class="basket-empty">
            <div>
                <p>Nothing here yet.</p>
                <p>Go ahead and choose something delicious!</p>
            </div>
            <img class="basket-empty-icon" src="./assets/icons/cart-peach.svg" alt="">
        </div>`;
}


function getFilledBasketTemplate(itemsHtml) {                   // Liste (scrollt) und Summen (bleiben stehen)
    return /*html*/ `
        <div id="basketItems" class="basket-items">${itemsHtml}</div>
        <div class="basket-summary">
            <div class="summary-row"><span>Subtotal</span><span id="subtotal"></span></div>
            <div class="summary-row"><span>Delivery fee</span><span>${formatPrice(deliveryFee)}</span></div>
            <div class="summary-row summary-total"><span>Total</span><span id="total"></span></div>
            <button id="buyButton" class="buy-button" onclick="buyNow()"></button>
        </div>`;
}


function getBasketItemTemplate(index) {                         // Rahmen einer Warenkorb-Card, Inhalt kommt extra
    return /*html*/ `
        <article id="basketItem${index}" class="basket-item">${getBasketItemContentTemplate(index)}</article>`;
}


function getBasketItemContentTemplate(index) {
    let dish = myDishes[index];
    return /*html*/ `
        <div class="basket-item-head">
            <h3 class="basket-item-name">${dish.amount} x ${dish.name}</h3>
            ${getTopDeleteTemplate(index)}
        </div>
        <div class="basket-item-row">
            ${getAmountControlTemplate(index)}
            <span class="basket-item-price">${formatPrice(dish.price * dish.amount)}</span>
        </div>`;
}


function getAmountControlTemplate(index) {                      // − Menge +
    return /*html*/ `
        <div class="amount-control">
            ${getDecreaseTemplate(index)}
            <span class="amount">${myDishes[index].amount}</span>
            <button class="amount-button" onclick="increaseAmount(${index})" aria-label="One more">+</button>
        </div>`;
}


function getDecreaseTemplate(index) {                           // Menge 1: Mülleimer statt Minus (Figma)
    if (myDishes[index].amount === 1) {
        return getDeleteButtonTemplate(index, '');
    }
    return /*html*/ `
        <button class="amount-button" onclick="decreaseAmount(${index})" aria-label="One less">−</button>`;
}


function getTopDeleteTemplate(index) {                          // ab Menge 2: Mülleimer oben rechts
    if (myDishes[index].amount === 1) {
        return '';
    }
    return getDeleteButtonTemplate(index, 'delete-top');
}


function getDeleteButtonTemplate(index, extraClass) {
    return /*html*/ `
        <button class="delete-button ${extraClass}" onclick="deleteFromBasket(${index})" aria-label="Remove from basket">
            <img src="./assets/icons/trash.svg" alt="">
        </button>`;
}
