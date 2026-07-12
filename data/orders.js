export let orders = JSON.parse(localStorage.getItem('orders')) || [];

function saveToStorage() {
  localStorage.setItem('orders', JSON.stringify(orders));
}

export function addOrder(order) {
  // unshift adds to the front of the array,
  // so the newest order shows up first.
  orders.unshift(order);
  saveToStorage();
}

export function getOrder(orderId) {
  let matchingOrder;

  orders.forEach((order) => {
    if (order.id === orderId) {
      matchingOrder = order;
    }
  });

  return matchingOrder;
}
