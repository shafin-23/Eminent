# Eminent Q — Silk House (Next.js)

An interactive storefront for Eminent Q. Next.js 16 (App Router), TypeScript, Tailwind CSS 4 and GSAP.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
npm run lint       # type-check
```

Requires Node 20.9 or newer.

## Page order

| # | Section | Component | What it does |
|---|---------|-----------|--------------|
| 1 | Curtain intro | `components/Curtain.tsx` | Red zari silk curtain parts after 1.5 s and reveals the store |
| 2 | Hero + band | `components/Hero.tsx` | "Woven for the Divine." GSAP ScrollTrigger zooms and blurs the store (walk-in), then the two-model scene with the maroon marquee |
| 3 | Six moods | `components/Moods.tsx` | Mood tiles that link to the rack |
| 4 | Try the Look | `components/TryTheLook.tsx` | 8 looks. Hover blurs the others; click opens the look with numbered hotspots, a piece list, the total and "Add full look to bag" |
| 5 | Pick a Silk | `components/PickASilk.tsx` | Curved 3D card deck. Mouse tilt, ripple on poke, heart, + adds to bag |
| 6 | The Rack | `components/Rack.tsx` | Category chips with counts, swaying hangers. A piece comes off the rail with front/back, blouse sizes and Add to bag |
| 7 | Ten muses | `components/Muses.tsx` | Numbered cards, angled marquee, "View cart" / "Shop the Rack" |
| 8 | Feel the drape | `components/FeelTheDrape.tsx` | Centre film with play/pause, parallax photo columns |
| 9 | Silk, in motion | `components/Reels.tsx`, `StoryViewer.tsx` | Reel coverflow; full-screen story player (progress bars, tap sides, hold to pause, swipe down or Esc to close) |
| 10 | Bridal | `components/Bridal.tsx` | Arch coverflow with name, rating, price and Add to cart |
| 11 | Three silks, one weave | `components/Weave.tsx` | Canvas ribbons. Pick three swatches and they braid; 10% off is applied |
| 12 | Footer, ticker, cart | `Footer.tsx`, `Ticker.tsx`, `CartDrawer.tsx` | Magenta footer, fixed bottom ticker, slide-over bag with bKash / Card / COD |

Shared pieces: `components/Store.tsx` (bag, saved pieces, toast), `components/Coverflow.tsx` (reels and bridal), `components/Nav.tsx` (active link follows the scroll).

## Where things live

- `lib/data.ts` — every product, look, reel, price and label. Edit content here.
- `lib/art.ts` — SVG drawings of sarees, models and the showroom. These stand in for photography.
- `lib/photos.ts` — photo slots. Put files in `public/photos/` and set the path; the drawing is replaced automatically. `.mp4` / `.webm` play muted and looped.
- `app/globals.css` — the theme and all section styles, in page order. Colours are CSS variables at the top.
- `app/api/products/route.ts` — `GET /api/products?cat=&sort=price-asc|price-desc&min=&max=` reading from `lib/data.ts`.

## Next steps (from the project blueprint)

1. **Photography:** fill `lib/photos.ts`. To use photos on cards, reels and the rack too, replace the `tile(...)` / `garment(...)` calls in those components with `<Image>` from `next/image` and add an `image` field to the records in `lib/data.ts`.
2. **Database:** move `lib/data.ts` into MySQL/PostgreSQL (products, variants with size/price/stock, orders) and have `app/api/products` query it.
3. **Payments:** `placeOrder` in `CartDrawer.tsx` is marked `TODO`. Create `app/api/orders` that saves the order and starts a bKash Merchant API or SSLCommerz session; COD just saves the order.
4. **Admin panel:** `app/admin` for product upload, price/size edits, stock on/off and order tracking.
5. **Fonts:** loaded from Google Fonts in `app/layout.tsx`. For self-hosting, switch to `next/font/google` (Inter Tight, Anton, Cormorant Garamond).
