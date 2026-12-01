// Templates


function getCategoryLinkTemplate(category) {
    return /*html*/ `
        <a class="category-link" href="#${category.id}">
            <img src="${category.image}" alt="${category.name}">
            <span>${category.name}</span>
        </a>`;
}


function getCategoryTemplate(category, dishesHtml) {
    return /*html*/ `
        <section class="category">
            <div id="${category.id}" class="category-anchor"></div>
            ${getCategoryHeaderTemplate(category)}
            ${dishesHtml}
        </section>`;
}


function getCategoryHeaderTemplate(category) {
    return /*html*/ `
        <div class="category-header">
            <img class="category-image" src="${category.image}" alt="${category.name}">
            <h2 class="category-title">
                <span class="category-name">${category.name}</span>
                <span class="category-short-name">${category.shortName}</span>
                <span class="category-note">${category.note}</span>
            </h2>
        </div>`;
}


function getDishTemplate(index) {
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


function getDishInfoTemplate(index) {
    return /*html*/ `
        <div class="card-body dish-body">
            <div class="dish-head">
                <h3 class="card-title dish-name">${myDishes[index].name}</h3>
                <span class="dish-price dish-price-top">${formatPrice(myDishes[index].price)}</span>
            </div>
            <p class="card-text dish-description">${myDishes[index].description}</p>
            ${getDishFooterTemplate(index)}
        </div>`;
}


function getDishFooterTemplate(index) {
    return /*html*/ `
        <div class="dish-footer">
            <span class="dish-price dish-price-bottom">${formatPrice(myDishes[index].price)}</span>
            <button id="addButton${index}" class="dish-button" onclick="addToBasket(${index})">Add to basket</button>
        </div>`;
}


function getEmptyBasketTemplate() {
    return /*html*/ `
        <div class="basket-empty">
            <div>
                <p>Nothing here yet.</p>
                <p>Go ahead and choose something delicious!</p>
            </div>
            <img class="basket-empty-icon" src="./assets/icons/cart-peach.svg" alt="Empty basket">
        </div>`;
}


function getFilledBasketTemplate(itemsHtml) {
    return /*html*/ `
        <div id="basketItems" class="basket-items">${itemsHtml}</div>
        <div class="basket-summary">
            <div class="summary-row"><span>Subtotal</span><span id="subtotal"></span></div>
            <div class="summary-row"><span>Delivery fee</span><span>${formatPrice(deliveryFee)}</span></div>
            <div class="summary-row summary-total"><span>Total</span><span id="total"></span></div>
            <button id="buyButton" class="buy-button" onclick="buyNow()"></button>
        </div>`;
}


function getBasketItemTemplate(index, contentHtml) {
    return /*html*/ `
        <article id="basketItem${index}" class="basket-item">${contentHtml}</article>`;
}


function getBasketItemContentTemplate(dish, topDeleteHtml, amountControlHtml, priceText) {
    return /*html*/ `
        <div class="basket-item-head">
            <h3 class="basket-item-name">${dish.amount} x ${dish.name}</h3>
            ${topDeleteHtml}
        </div>
        <div class="basket-item-row">
            ${amountControlHtml}
            <span class="basket-item-price">${priceText}</span>
        </div>`;
}


function getAmountControlTemplate(index, amount, decreaseHtml) {
    return /*html*/ `
        <div class="amount-control">
            ${decreaseHtml}
            <span class="amount">${amount}</span>
            <button class="amount-button" onclick="increaseAmount(${index})" aria-label="One more">+</button>
        </div>`;
}


function getMinusButtonTemplate(index) {
    return /*html*/ `
        <button class="amount-button" onclick="decreaseAmount(${index})" aria-label="One less">-</button>`;
}


function getDeleteButtonTemplate(index, extraClass) {
    return /*html*/ `
        <button class="delete-button ${extraClass}" onclick="deleteFromBasket(${index})" aria-label="Remove from basket">
            <img src="./assets/icons/trash.svg" alt="Delete">
        </button>`;
}
