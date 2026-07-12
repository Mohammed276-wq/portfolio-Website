# QuickCart — E-Commerce Website

A fully interactive online store built with **HTML, CSS, and vanilla
JavaScript** — no frameworks. The shopping flow (cart, checkout,
orders, tracking) is inspired by leading e-commerce sites.

**Live demo:** https://mohammed276-wq.github.io/amazon-clone-ecommerce-/

## Features

- 🛍️ **Product catalog** — browse products with images, ratings, and prices
- 🔍 **Search** — filter products by name or keyword from any page
- 🛒 **Shopping cart** — add products with a quantity selector; the cart
  is saved in localStorage so it survives page refreshes
- 💳 **Checkout page** — update quantities, delete items, and choose a
  delivery speed per item, with live-calculated delivery dates
- 🧾 **Order summary** — items subtotal, shipping, tax, and order total,
  recalculated instantly after every change
- 📦 **Orders page** — place real orders, see order history, and re-buy
  items with one click
- 🚚 **Package tracking** — a live progress bar (Preparing → Shipped →
  Delivered) based on the time remaining until estimated delivery
- 📱 **Responsive design** — works on desktop, tablet, and mobile

## Skills demonstrated

- DOM manipulation and event listeners
- ES modules (`import` / `export`) for organized, reusable code
- localStorage for data persistence
- URL parameters for passing data between pages
- Array methods (`forEach`, `filter`, `some`, `push`)
- Template literals for generating HTML from data
- Date arithmetic and formatting with the built-in `Date` object

## Running it locally

No build step needed — it's plain HTML, CSS, and JavaScript.
Because the site uses JavaScript modules, it must be served over HTTP
(opening the file directly won't work in some browsers):

```bash
# from the project folder:
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

## Pages

| Page | Description |
| --- | --- |
| `index.html` | Product catalog with search and add-to-cart |
| `checkout.html` | Cart review, delivery options, and order placement |
| `orders.html` | Order history with buy-again and tracking links |
| `tracking.html` | Live delivery progress for a specific package |
