# React FakeStore Cart

A simple React app demonstrating products listing from Fake Store API and a cart with add/remove and quantity management. Built with React, React Router and Tailwind CSS.

## Features
- Fetch products from the Fake Store API
- Display products with image, title, price, description
- Responsive product grid
- Add/Remove items to/from cart
- Increase/Decrease quantity per item
- Subtotal, 10% discount, total
- Routing between Products and Cart pages

## Setup
1. Install dependencies:
```bash
npm install
```
2. Run dev server:
```bash
npm run dev
```

## Notes
- Prices shown use ₹ for demo. Change symbol if you prefer USD.
- Cart state resets on refresh (no persistence).