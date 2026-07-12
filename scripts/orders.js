import {orders} from '../data/orders.js';
import {products} from '../data/products.js';
import {cart, addToCart} from '../data/cart.js';
import {setupSearch} from './shared/search.js';

function getProduct(productId) {
  let matchingProduct;

  products.forEach((product) => {
    if (product.id === productId) {
      matchingProduct = product;
    }
  });

  return matchingProduct;
}

function formatDate(timeMs) {
  return new Date(timeMs).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric'
  });
}

function updateCartQuantity() {
  let cartQuantity = 0;

  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
}

function productsHTML(order) {
  let html = '';

  order.products.forEach((orderProduct) => {
    const product = getProduct(orderProduct.productId);

    html += `
      <div class="product-image-container">
        <img src="${product.image}">
      </div>

      <div class="product-details">
        <div class="product-name">
          ${product.name}
        </div>
        <div class="product-delivery-date">
          Arriving on: ${formatDate(orderProduct.estimatedDeliveryTimeMs)}
        </div>
        <div class="product-quantity">
          Quantity: ${orderProduct.quantity}
        </div>
        <button class="buy-again-button button-primary js-buy-again"
          data-product-id="${product.id}">
          <img class="buy-again-icon" src="images/icons/buy-again.png">
          <span class="buy-again-message">Buy it again</span>
        </button>
      </div>

      <div class="product-actions">
        <a href="tracking.html?orderId=${order.id}&productId=${product.id}">
          <button class="track-package-button button-secondary">
            Track package
          </button>
        </a>
      </div>
    `;
  });

  return html;
}

function renderOrders() {
  if (orders.length === 0) {
    document.querySelector('.js-orders-grid').innerHTML = `
      <div class="no-orders-message">
        You have no orders yet.
        <a class="link-primary" href="amazon.html">Start shopping</a>
        and place your first order!
      </div>
    `;
    return;
  }

  let ordersHTML = '';

  orders.forEach((order) => {
    ordersHTML += `
      <div class="order-container">
        <div class="order-header">
          <div class="order-header-left-section">
            <div class="order-date">
              <div class="order-header-label">Order Placed:</div>
              <div>${formatDate(order.orderTimeMs)}</div>
            </div>
            <div class="order-total">
              <div class="order-header-label">Total:</div>
              <div>$${(order.totalCostCents / 100).toFixed(2)}</div>
            </div>
          </div>

          <div class="order-header-right-section">
            <div class="order-header-label">Order ID:</div>
            <div>${order.id}</div>
          </div>
        </div>

        <div class="order-details-grid">
          ${productsHTML(order)}
        </div>
      </div>
    `;
  });

  document.querySelector('.js-orders-grid').innerHTML = ordersHTML;

  document.querySelectorAll('.js-buy-again').forEach((button) => {
    button.addEventListener('click', () => {
      addToCart(button.dataset.productId);
      updateCartQuantity();

      // Give the user feedback, then switch the button back.
      button.querySelector('.buy-again-message').innerHTML = 'Added to cart';
      setTimeout(() => {
        button.querySelector('.buy-again-message').innerHTML = 'Buy it again';
      }, 1500);
    });
  });
}

renderOrders();
updateCartQuantity();
setupSearch();
