# Eminent Queen's Attire — Luxury 3D Digital Showroom & E-Commerce

An interactive 3D digital couture flagship and full e-commerce storefront for **Eminent Queen's Attire** (Shop 123, Ground Floor, Rupayan Shopping Square, Bashundhara R/A, Dhaka-1229, Bangladesh) built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS 4**, and **Three.js**.

## Key Features

- **3D Cinematic Intro & Header Transition**: Three.js rotating brand logo (`public/photos/logo.png`) with champagne metallic lighting, circular 3D brand name ring, skip option, and smooth dock into the permanent header.
- **Interactive 3D Virtual Showroom**: Built around the real Shop 123 exterior (`public/photos/showroom-exterior.jpg`) with opening glass entrance doors, camera walk-in, drag-to-look interior salon, zone hotspots, and actual showroom photo viewer.
- **Luxury Theme & Scoped Bridal Spotlight**: Cream, Ivory, Powder/Bokeh Pink, and Soft Champagne Gold palette across the site, plus a dedicated Bridal Dark Mode Spotlight section.
- **Interactive Hanger Rail / Rack & Grid Catalogue**: Video-style swaying hanger rail with click-to-pull-forward spotlight, Front View / Back Detail toggle, Unstitched & Stitched 3-occasion shortlist (`Regular Wear`, `Party Wear`, `Bridal Wear`), and advanced filtering & sorting.
- **Multi-Currency, Try the Look, Cart & Checkout**: Live `BDT (৳)` / `PKR (₨)` / `EUR (€)` switcher, 4-piece ensemble bundles, dedicated `/cart` page + slide-over bag drawer, Customer Information Form, promo codes, and `bKash`, `SSLCommerz`, `Card`, and `COD` (with advance delivery option).
- **Private Owner Admin Dashboard (`/admin`)**: Business analytics, product management, order confirmation with automated SMS/Email alerts, marketing banners & promos, and RS Group multi-brand architecture (`lib/brands.ts`).

## Run Locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # TypeScript check
npm run build    # Production build
```
