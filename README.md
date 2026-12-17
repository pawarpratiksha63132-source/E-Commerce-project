# ShopSphere

ShopSphere is a responsive React + Vite storefront demo. It includes product browsing, category and price filters, search, sorting, product details, a persistent cart and wishlist, local demo account forms, checkout, and an order confirmation page.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; run ESLint with `npm run lint`.

## Demo behavior

- Cart, wishlist, demo account/session, and the latest order use browser LocalStorage.
- Login and registration are frontend demonstrations only. Passwords are stored in this browser and are not secure; production authentication requires a backend.
- Checkout supports Cash on Delivery and a clearly labelled demo online option. No real payment or order is processed.
- Product and editorial photos load from Unsplash, with placeholder fallbacks where applicable.
