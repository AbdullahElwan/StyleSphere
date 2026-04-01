// 1. LOAD DATA: Instead of empty [], try to get data from memory
let cartList = JSON.parse(localStorage.getItem('myShoppingChat')) || [];

function displaySummaryDetails() {

    let listenerCartContainer = document.querySelector(".summary-details-items")

    if (!listenerCartContainer) return; // Stop if we are on the shop page

    function calculatePrice(cartItem) {
        return cartItem.item.price * cartItem.quantity;
    }

    let total = 0;
    listenerCartContainer.innerHTML = cartList.length !== 0 ? cartList.map((cartItem, index) => {
        total += calculatePrice(cartItem);
        return `<div class="s-row" key="${index}">
                        <span class="black-text">${cartItem.item.name}</span>
                        <span class="s-price">${calculatePrice(cartItem)}</span>
                    </div>`

    }).join('') : `<h3 style="text-align: center;">No Item Founded</h3>`


    const totalElement = document.querySelector('.s-row.total-line .s-price');

    if (totalElement) totalElement.textContent = `${total}$`;

}

function displayCart() {

    let listenerCartContainer = document.querySelector(".product-items")
    if (!listenerCartContainer) return; // Stop if we are on the shop page
    listenerCartContainer.innerHTML = cartList.length !== 0 ? cartList.map((cartItem, i) => {
        return `<div class="cart-item" key=${i}>
                <div style="display: flex;">
                <div class="p-image">
                    <img src="../shop/${cartItem.item.image}" alt="${cartItem.item.name}">
                </div>
                <div class="p-details">
                    <h3>${cartItem.item.name}</h3>
                    <div class="p-price">${cartItem.item.price}</div>
                    <div class="qty-wrapper">
                        <button class="qty-btn" onclick="decrementQuantity(${cartItem.item.id})">-</button>
                        <span class="qty-num">${cartItem.quantity}</span>
                        <button class="qty-btn" onclick="incrementQuantity(${cartItem.item.id})">+</button>
                    </div>
                </div>
                </div>
                <i class="fa-regular fa-trash-can" onclick="deleteCartItem(${cartItem.item.id})"></i>
            </div>`

    }).join('') : `
    <h1 style="text-align: center; display: flex; flex-direction: column; align-items: center;">
        <img src="../../assets/Icons/empty_cart.svg" alt="Empty Cart" style="width: 200px;">
        No Item Founded</h1>`

    displaySummaryDetails();
}

function decrementQuantity(itemId) {
    const selectedItem = cartList.find((cartItem) => cartItem.item.id === itemId);
    if (!selectedItem) return;
    if (selectedItem.quantity > 1) {
        selectedItem.quantity--;
        localStorage.setItem('myShoppingChat', JSON.stringify(cartList));
        displayCart();
        displaySummaryDetails();
    }
}
function incrementQuantity(itemId) {
    const selectedItem = cartList.find((cartItem) => cartItem.item.id === itemId);
    if (!selectedItem) return;
    selectedItem.quantity++;
    localStorage.setItem('myShoppingChat', JSON.stringify(cartList));
    displayCart();
    displaySummaryDetails();
}



displayCart();

displaySummaryDetails();



function deleteCartItem(itemId) {

    function decrementQuantity(itemId) {
        const selectedItem = cartList.find((cartItem) => cartItem.item.id === itemId);
        if (!selectedItem) return;
        if (selectedItem.quantity > 1) {
            selectedItem.quantity--;
            localStorage.setItem('myShoppingChat', JSON.stringify(cartList));
            displayCart();
            displaySummaryDetails();
        }
    }
    function incrementQuantity(itemId) {
        const selectedItem = cartList.find((cartItem) => cartItem.item.id === itemId);
        if (!selectedItem) return;
        selectedItem.quantity++;
        localStorage.setItem('myShoppingChat', JSON.stringify(cartList));
        displayCart();
        displaySummaryDetails();
    }


}

displayCart();

displaySummaryDetails();



function deleteCartItem(itemId) {
    const selectedItem = cartList.find((cartItem) => cartItem.item.id === itemId);
    if (!selectedItem) return;
    cartList.splice(cartList.indexOf(selectedItem), 1);
    localStorage.setItem('myShoppingChat', JSON.stringify(cartList));
    displayCart();
    displaySummaryDetails();
}