import {cart, addToCart} from '../data/cart.js';
import {products} from '../data/products.js';
import {setupSearch} from './shared/search.js';

// If the URL has a search query (amazon.html?search=...),
// only show products that match it.
const url = new URL(window.location.href);
const searchQuery = url.searchParams.get('search');

let filteredProducts = products;

if (searchQuery) {
  const query = searchQuery.toLowerCase();

  filteredProducts = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(query);
    const matchesKeyword = product.keywords.some((keyword) =>
      keyword.toLowerCase().includes(query)
    );

    return matchesName || matchesKeyword;
  });

  // Keep the search text in the search bar.
  document.querySelector('.search-bar').value = searchQuery;
}

let productsHTML = '';

filteredProducts.forEach((product) => {
  productsHTML += `
    <div class="product-container">
          <div class="product-image-container">
            <img
              class="product-image"
              src="${product.image}"
            />
          </div>

          <div class="product-name limit-text-to-2-lines">
           ${product.name}
          </div>

          <div class="product-rating-container">
            <img
              class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars * 10}.png"
            />
            <div class="product-rating-count link-primary">${product.rating.count}</div>
          </div>

          <div class="product-price">$${(product.priceCents / 100).toFixed(2)}</div>

          <div class="product-quantity-container">
            <select class="js-quantity-selector-${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart js-added-to-cart-${product.id}">
            <img src="images/icons/checkmark.png" />
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart"
          data-product-id="${product.id}">Add to Cart</button>
        </div>
  `;
});

if (filteredProducts.length === 0) {
  // Escape HTML characters so search text is always
  // displayed as plain text, never run as code.
  const safeQuery = searchQuery
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  productsHTML = `
    <div class="no-results-message">
      No products matched your search for "${safeQuery}".
      <a class="link-primary" href="amazon.html">Show all products</a>
    </div>
  `;
}

document.querySelector('.js-products-grid').innerHTML = productsHTML;

function updateCartQuantity() {
  let cartQuantity = 0;

  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
}

// Remembers the timeout for each product's "Added" message,
// so quickly clicking twice doesn't hide the message too early.
const addedMessageTimeouts = {};

function showAddedMessage(productId) {
  const message = document.querySelector(`.js-added-to-cart-${productId}`);
  message.style.opacity = 1;

  const previousTimeout = addedMessageTimeouts[productId];
  if (previousTimeout) {
    clearTimeout(previousTimeout);
  }

  addedMessageTimeouts[productId] = setTimeout(() => {
    message.style.opacity = 0;
  }, 2000);
}

document.querySelectorAll('.js-add-to-cart').forEach((button) => {
  button.addEventListener('click', () => {
    const productId = button.dataset.productId;

    const quantitySelector = document.querySelector(
      `.js-quantity-selector-${productId}`
    );
    const quantity = Number(quantitySelector.value);

    addToCart(productId, quantity);
    updateCartQuantity();
    showAddedMessage(productId);
  });
});

updateCartQuantity();
setupSearch();
