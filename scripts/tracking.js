import {getOrder} from '../data/orders.js';
import {products} from '../data/products.js';
import {cart} from '../data/cart.js';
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

function updateCartQuantity() {
  let cartQuantity = 0;

  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
}

function renderTracking() {
  // Read the orderId and productId out of the URL
  // (e.g. tracking.html?orderId=abc&productId=xyz).
  const url = new URL(window.location.href);
  const orderId = url.searchParams.get('orderId');
  const productId = url.searchParams.get('productId');

  const order = getOrder(orderId);

  let orderProduct;
  if (order) {
    order.products.forEach((product) => {
      if (product.productId === productId) {
        orderProduct = product;
      }
    });
  }

  if (!order || !orderProduct) {
    document.querySelector('.js-order-tracking').innerHTML = `
      <a class="back-to-orders-link link-primary" href="orders.html">
        View all orders
      </a>
      <div class="delivery-date">
        We couldn't find that package.
      </div>
      <div class="product-info">
        Go to your orders and click "Track package" on an item.
      </div>
    `;
    return;
  }

  const product = getProduct(orderProduct.productId);

  // How far along is the delivery? 0% = just ordered,
  // 100% = delivery time reached.
  const totalDeliveryTimeMs =
    orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
  const timePassedMs = Date.now() - order.orderTimeMs;

  let progressPercent = (timePassedMs / totalDeliveryTimeMs) * 100;
  progressPercent = Math.max(2, Math.min(progressPercent, 100));

  const isDelivered = progressPercent >= 100;

  const deliveryDateString = new Date(orderProduct.estimatedDeliveryTimeMs)
    .toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    });

  document.querySelector('.js-order-tracking').innerHTML = `
    <a class="back-to-orders-link link-primary" href="orders.html">
      View all orders
    </a>

    <div class="delivery-date">
      ${isDelivered ? 'Delivered on' : 'Arriving on'} ${deliveryDateString}
    </div>

    <div class="product-info">
      ${product.name}
    </div>

    <div class="product-info">
      Quantity: ${orderProduct.quantity}
    </div>

    <img class="product-image" src="${product.image}">

    <div class="progress-labels-container">
      <div class="progress-label ${progressPercent < 50 ? 'current-status' : ''}">
        Preparing
      </div>
      <div class="progress-label ${progressPercent >= 50 && !isDelivered ? 'current-status' : ''}">
        Shipped
      </div>
      <div class="progress-label ${isDelivered ? 'current-status' : ''}">
        Delivered
      </div>
    </div>

    <div class="progress-bar-container">
      <div class="progress-bar" style="width: ${progressPercent}%;"></div>
    </div>
  `;
}

renderTracking();
updateCartQuantity();
setupSearch();
