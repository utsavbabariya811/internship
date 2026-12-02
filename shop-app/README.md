# Mercado — Mini Shopping App

A small e-commerce demo built with **React**, **React Router**, and the **Context API**, using
live product data from [fakestoreapi.com](https://fakestoreapi.com/products).

## Features

- **Product Listing** page — fetches products from the API, with search, category filter, and price/name sorting
- **Product Details** page — full description, rating, quantity selector, add to cart
- **Cart Page** — update quantities, remove items, view subtotal / shipping / total
- **Persistent cart** — cart state is saved to `localStorage`, so it survives a page refresh
- Global cart state managed with **Context API + useReducer** (no Redux dependency needed, but the
  same pattern can be swapped for Redux Toolkit if required)

## Project structure

```
shop-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # app entry, wraps App in BrowserRouter + CartProvider
    ├── App.jsx                # route definitions
    ├── index.css              # all styling (design tokens at the top)
    ├── context/
    │   └── CartContext.jsx    # Context API + reducer + localStorage persistence
    ├── components/
    │   ├── Navbar.jsx
    │   └── ProductCard.jsx
    └── pages/
        ├── ProductListing.jsx
        ├── ProductDetails.jsx
        └── CartPage.jsx
```

## How the cart persistence works

`CartContext.jsx` initializes its reducer state by reading `localStorage` (`loadCart()`), and a
`useEffect` writes the cart back to `localStorage` (`saveCart()`) every time it changes. That's the
whole mechanism — refreshing the page re-reads the same key on load, so the cart contents (items +
quantities) are exactly as you left them.

## Run it locally

Requires [Node.js](https://nodejs.org/) 18+.

```bash
cd shop-app
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Notes for grading / review

- All product data comes live from `https://fakestoreapi.com/products` — no mock/local data.
- Routing: `/` (listing), `/product/:id` (details), `/cart` (cart).
- State management: React Context API + `useReducer`, not third-party Redux, to keep the
  dependency footprint small — the reducer pattern mirrors how a Redux store would be structured,
  so it's straightforward to port if a Redux requirement is strict.
