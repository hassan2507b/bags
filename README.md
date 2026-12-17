# Nextag Bags – React (v2)

Luxury bags & wallets store (Louis Vuitton, Prada, Gucci, Chanel, Michael Kors) built with React + Vite.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
```

## Kya kya naya hai

- **Poora cart**: Add to bag, quantity, drawer, free-shipping progress bar, localStorage mein save.
- **Checkout** page: delivery form, payment option, promo code `CARD5` (5% off, card/bank par), order confirmation. (Demo — koi real payment nahi.)
- **Search** (header icon): live results + "see all"; **Quick view** modal; **Wishlist** page.
- **Shop all** + har brand page par filters (Women/Men, Bags/Wallets, sort) — URL mein save hote hain.
- Naya single design system (`src/styles/index.css`), mobile responsive, accessible (labels, focus, Esc).
- **Data theek kiya**: LV/Chanel pages par Gucci ke naam aur images the, prices toot-phoot thi (`$22.250`, `Rs 17.2300`). Ab `src/data/catalog.js` mein 87 products, sahi brand/naam/price (USD).
- **Images**: 14 MB PNG -> 1.3 MB WebP (`public/img`), lazy loading.
- Bootstrap/CDN hacks hata diye (`usePageAssets` nahi raha) — ab sab kuch ek hi CSS se.
- Purane URLs (`/lv`, `/feed`, `/login`, ...) naye routes par redirect hote hain.
- Feedback form: star rating, localStorage mein save; 4★+ feedback home page par review ban kar aata hai.

## Structure

```
src/data/catalog.js        <- brands + products (yahin se naya product add karo)
src/context/StoreContext   <- cart, wishlist, overlays, toast
src/components/            <- Header, Footer, ProductCard, CartDrawer, SearchOverlay, QuickView ...
src/pages/                 <- Home, Shop, Brand, Wishlist, Checkout, Contact, Feedback, About
```

## Note
Prices aur product names images dekh kar likhe gaye hain (original data galat tha) — apni real prices `catalog.js` mein badal lein.
