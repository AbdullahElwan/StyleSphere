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

// parse the URL parameters
const urlParams = new URLSearchParams(window.location.search);
const productId = Number(urlParams.get('id'));

// Find the product
const product = items.find(item => item.id === productId);

if (product) {
  // Update the UI
  document.querySelector('.title').textContent = product.name;
  document.querySelector('.after-price').textContent = `$${product.price}`;
  document.querySelector('.price-text:not(.after-price)').textContent = `$${product.price * 1.5}`; // Fake original price

  // Fix image path (needs to point to shop/images)
  const imgElement = document.querySelector('.product-images-container img');
  imgElement.src = `../../pages/shop/${product.image}`;
  imgElement.alt = product.name;

  // Add to cart functionality
  const addToCartBtn = document.querySelector('.add-cart-btn');
  addToCartBtn.onclick = function () {
    addToCart(product.id);
    alert('Item added to cart!'); // Optional feedback
  };
} else {
  document.querySelector('.product-info').innerHTML = '<h2>Product not found</h2>';
}

function addToCart(itemId) {
  let cartList = JSON.parse(localStorage.getItem('myShoppingChat')) || [];

  const selectedItem = items.find((item) => item.id === itemId);
  const existingItem = cartList.find((cartItem) => cartItem.item.id === itemId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cartList.push(new CartItem(selectedItem, 1));
  }

  localStorage.setItem('myShoppingChat', JSON.stringify(cartList));
  console.log("Saved to storage:", cartList);
}