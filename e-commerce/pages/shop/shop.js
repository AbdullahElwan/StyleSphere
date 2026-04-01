// TYPES
class Item {
  constructor(id, image, name, price) {
    this.id = id;
    this.image = image;
    this.name = name;
    this.price = price;
  }
}

class CartItem {
  constructor(item, quantity) {
    this.item = item;
    this.quantity = quantity;
  }
}

// Codes

// 1. LOAD DATA: Instead of empty [], try to get data from memory
let cartList = JSON.parse(localStorage.getItem('myShoppingChat')) || [];

const items = [
  new Item(1, "images/image-1.jpg", "Smart Casual Brown Blazer", 100),
  new Item(2, "images/image-2.jpg", "Modern Relaxed Beige Outfit", 200),
  new Item(3, "images/image-3.jpg", "Blue Check Casual Shirt", 300),
  new Item(4, "images/image-4.jpg", "Urban Layered Streetwear", 400),
  new Item(5, "images/image-5.jpg", "Teal Comfort Hoodie", 500),
  new Item(6, "images/image-6.jpg", "Street Style Black Jacket Look", 600),
  new Item(7, "images/image-7.jpg", "Minimal White Tee Outfit", 700),
  new Item(8, "images/image-8.jpg", "Fresh Mint Hoodie Style", 800),
  new Item(9, "images/image-9.jpg", "Light Blue Casual Blazer", 900),
  new Item(10, "images/image-10.jpg", "Autumn Classic Coat Look", 1000),
];

let listenerContainer = document.querySelector(".gallery")

listenerContainer.innerHTML = items.map((item) => {
  return `
         <div class="item" key=${item.id}>
         <a href="../../pages/product-details/product-details.html?id=${item.id}">
            <img src="${item.image}" alt="${item.name}">
            <div class="item-info">
                <span class="name">${item.name}</span>
                <span class="price">$${item.price}</span>
            </div>
            </a>
            <button class="add-to-cart" onclick="addToCart(${item.id})">ADD TO CART</button>
        </div>
        `
}).join('');


function addToCart(itemId) {
  const selectedItem = items.find((item) => item.id === itemId);
  const existingItem = cartList.find((cartItem) => cartItem.item.id === itemId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cartList.push(new CartItem(selectedItem, 1));
  }

  // 2. SAVE DATA: Every time you update the list, save it to memory
  localStorage.setItem('myShoppingChat', JSON.stringify(cartList));

  console.log("Saved to storage:", cartList);
}


