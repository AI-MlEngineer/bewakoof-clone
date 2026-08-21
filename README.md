# Bewakoof Homepage Clone (Next.js)

A pixel-close replica of the Bewakoof.com men's homepage, built with Next.js 14 (App Router) and TypeScript.

## Sections included

1. **Hero banner** — 4 rotating slides, auto-plays right → left every 3s (smooth scroll).
2. **Bestsellers** — promo strip + product row with manual prev/next arrow buttons.
3. **Trending Categories** — auto-plays left → right every 3s (smooth scroll).
4. **New Arrivals** — product cards with price, MRP strike-through and discount %.
5. **Joggers** — auto-plays left → right every 3s, plus manual arrow buttons.
6. **Oversized Tees Haul** — static 6-tile category grid with an "Explore All" tile.
7. **Pants & Cargos** — product row with manual prev/next arrow buttons.
8. **Wardrobe Essentials** — 4-tile static grid with vertical category labels.
9. **Footer** — full footer with customer service, company links, social, payment
   icons, newsletter box, category link columns, and the "About Bewakoof" copy block.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm start
```

## Notes

- All product/category images are loaded directly from `images.bewakoof.com` via
  `next/image` (remote patterns are whitelisted in `next.config.js`).
- The auto-playing and manual carousels share one reusable component:
  `components/Scroller.tsx`. Pass `autoPlay`, `direction` (`forward` | `reverse`),
  `intervalMs`, and `showButtons` to control behavior per section.
- Prices/discounts/badges shown on product cards are illustrative placeholder
  copy matching the screenshots provided — swap in real catalog/CMS data when
  wiring this up to a backend.
