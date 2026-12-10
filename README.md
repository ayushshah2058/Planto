# Planto - Plant Shop (React + Tailwind + React Router)

## Run
```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build in dist/
npm run test:billing # checks discount and delivery rules
```

## Pages
`/` Home · `/shop` (filter, search, sort) · `/plants/:id` · `/cart` · `/checkout` · `/invoice/:orderId` · `/about` · `/contact`

## Billing rules (src/utils/billing.js, amounts in NRs)
- Coupons: `PLANTO10` (10%), `GREEN15` (15%), `WELCOME5` (5%)
- Bulk discount: extra 5% when the cart has 5 or more plants
- Delivery: FREE when the discounted subtotal is above NRs 500, otherwise NRs 100
- Cart and orders are saved in localStorage

## Customising
- Products: `src/data/plants.js`. Plants use SVG illustrations (`PlantArt`); to use real photos, add an `image` field and render an `<img>` in `PlantCard`, `ProductDetail`, `Cart` and `Home`.
- Glass effect: `.glass` / `.glass-strong` in `src/index.css`.
# Planto
