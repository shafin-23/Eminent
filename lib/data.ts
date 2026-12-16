import type { BrandId } from "./brands";

export type CurrencyCode = "BDT" | "PKR" | "EUR";

export const CURRENCIES: Record<CurrencyCode, { symbol: string; rateFromBDT: number; label: string }> = {
  BDT: { symbol: "৳", rateFromBDT: 1, label: "BDT (৳)" },
  PKR: { symbol: "₨", rateFromBDT: 2.34, label: "PKR (₨)" },
  EUR: { symbol: "€", rateFromBDT: 0.0077, label: "EUR (€)" },
};

/**
 * Converts a base BDT price into the selected storefront currency (BDT, PKR, or EUR)
 * and formats it with the appropriate currency symbol and decimal precision.
 */
export function formatPrice(amountBDT: number, currency: CurrencyCode = "BDT"): string {
  const cfg = CURRENCIES[currency];
  const converted = amountBDT * cfg.rateFromBDT;
  if (currency === "EUR") {
    return `${cfg.symbol}${converted.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return `${cfg.symbol}${Math.round(converted).toLocaleString("en-IN")}`;
}

export type MainCategory =
  | "Pakistani Bridal Collection"
  | "Pakistani Party Wear"
  | "Luxury Unstitched Dresses"
  | "Stitched Dresses"
  | "Semi-Bridal Collection"
  | "Lawn Collection"
  | "Pakistani Jewellery"
  | "Luxury Accessories (Shoes, Bags)"
  | "Panjabi Collections";

export type SubOccasion = "Regular Wear" | "Party Wear" | "Bridal Wear";
export type StitchedType = "Stitched" | "Unstitched" | "Ready-to-Wear" | "Accessory";
export type AvailabilityStatus = "In Stock" | "Low Stock" | "Pre-Order" | "Out of Stock";

export interface Product {
  id: string;
  brandId: BrandId;
  sku: string;
  name: string;
  brand: string;
  category: MainCategory;
  subCategory: SubOccasion;
  stitchedType: StitchedType;
  priceBDT: number;
  discountPriceBDT?: number;
  fabric: string;
  colors: { name: string; hex: string }[];
  sizes: string[];
  stock: number;
  availability: AvailabilityStatus;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  images: string[];
  video?: string;
  description: string;
  deliveryInfo: string;
  rating: number;
  reviewsCount: number;
  swatchHex: string;
  accentHex: string;
}

export const PRODUCT_CATEGORIES: MainCategory[] = [
  "Pakistani Bridal Collection",
  "Pakistani Party Wear",
  "Luxury Unstitched Dresses",
  "Stitched Dresses",
  "Semi-Bridal Collection",
  "Lawn Collection",
  "Pakistani Jewellery",
  "Luxury Accessories (Shoes, Bags)",
  "Panjabi Collections",
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "eq-br-001",
    brandId: "eq-attire",
    sku: "EQ-BR-001",
    name: "Noor-e-Sahar Ivory Zardozi Bridal Gown",
    brand: "Eminent Queen's Atelier",
    category: "Pakistani Bridal Collection",
    subCategory: "Bridal Wear",
    stitchedType: "Stitched",
    priceBDT: 92000,
    discountPriceBDT: 84500,
    fabric: "Pure Raw Silk & Organza Dupatta with Hand Zardozi",
    colors: [
      { name: "Champagne Ivory", hex: "#EADBC6" },
      { name: "Powder Blush", hex: "#EABFC7" },
    ],
    sizes: ["S", "M", "L", "Custom"],
    stock: 4,
    availability: "Low Stock",
    isNewArrival: true,
    isBestSeller: true,
    isFeatured: true,
    images: ["/photos/products/EQ-BR-001-1.jpg"],
    description:
      "Hand-embellished ivory Pakistani bridal couture featuring antique champagne dabka, floral resham sharara borders, and a scalloped organza bridal dupatta.",
    deliveryInfo: "Inside Dhaka 2–3 days • Custom bridal tailoring 10–14 days • Showroom pickup available at Shop 123",
    rating: 5.0,
    reviewsCount: 28,
    swatchHex: "#EADBC6",
    accentHex: "#C8A45D",
  },
  {
    id: "eq-br-002",
    brandId: "eq-attire",
    sku: "EQ-BR-002",
    name: "Meher-un-Nisa Lilac Blush Bridal Anarkali",
    brand: "Eminent Queen's Atelier",
    category: "Pakistani Bridal Collection",
    subCategory: "Bridal Wear",
    stitchedType: "Stitched",
    priceBDT: 78500,
    fabric: "Katan Silk & French Net with Sitara & Kora Work",
    colors: [
      { name: "Lilac Powder", hex: "#D7C2D4" },
      { name: "Ivory Mist", hex: "#F5EFE6" },
    ],
    sizes: ["S", "M", "L", "Custom"],
    stock: 6,
    availability: "In Stock",
    isNewArrival: true,
    isBestSeller: false,
    isFeatured: true,
    images: ["/photos/products/EQ-BR-002-1.jpg"],
    description:
      "Floor-sweeping flared peshwas bridal gown crafted in pastel lilac-blush tones with intricate champagne silver filigree and hand-beaded potli pairing.",
    deliveryInfo: "Inside Dhaka 2–3 days • Outside Dhaka 4–5 days • International shipping available",
    rating: 4.9,
    reviewsCount: 19,
    swatchHex: "#D7C2D4",
    accentHex: "#DFC28C",
  },
  {
    id: "eq-sb-003",
    brandId: "eq-attire",
    sku: "EQ-SB-003",
    name: "Zarqa Ivory Pearl Angrakha Semi-Bridal",
    brand: "Maria B. Luxury Edit",
    category: "Semi-Bridal Collection",
    subCategory: "Bridal Wear",
    stitchedType: "Stitched",
    priceBDT: 38500,
    discountPriceBDT: 34900,
    fabric: "Pure Chiffon & Raw Silk with Pearl & Floral Gotta",
    colors: [
      { name: "Warm Ivory", hex: "#F4EDE1" },
      { name: "Blush Floral", hex: "#E7C5CD" },
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 9,
    availability: "In Stock",
    isNewArrival: true,
    isBestSeller: true,
    isFeatured: true,
    images: ["/photos/products/EQ-SB-003-1.jpg"],
    description:
      "Graceful nikah and walima semi-bridal angrakha peshwas finished in ivory net, subtle pastel floral embroidery, and tasseled dori.",
    deliveryInfo: "Express Dhaka delivery within 24–48 hours",
    rating: 4.9,
    reviewsCount: 34,
    swatchHex: "#F4EDE1",
    accentHex: "#C8A45D",
  },
  {
    id: "eq-pw-004",
    brandId: "eq-attire",
    sku: "EQ-PW-004",
    name: "Mahoor Pistachio & Rose Zari Couture",
    brand: "Sana Safinaz Couture",
    category: "Pakistani Party Wear",
    subCategory: "Party Wear",
    stitchedType: "Stitched",
    priceBDT: 22800,
    discountPriceBDT: 19800,
    fabric: "Korean Organza & Embroidered Net with Zari Borders",
    colors: [
      { name: "Pistachio Sage", hex: "#A8B18B" },
      { name: "Rose Border", hex: "#C85278" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 14,
    availability: "In Stock",
    isNewArrival: true,
    isBestSeller: true,
    isFeatured: true,
    images: ["/photos/products/EQ-PW-004-1.jpg"],
    description:
      "Luminous pistachio green Pakistani festive ensemble detailed with pearl-tassel sleeves, cutwork hemline, and a jewel-toned rose-bordered organza dupatta.",
    deliveryInfo: "Ready to ship • Same-day Bashundhara pickup",
    rating: 4.8,
    reviewsCount: 41,
    swatchHex: "#A8B18B",
    accentHex: "#C8A45D",
  },
  {
    id: "eq-pw-005",
    brandId: "eq-attire",
    sku: "EQ-PW-005",
    name: "Aleeza Rose Orchid Sequin Party Gown",
    brand: "Elan Festive",
    category: "Pakistani Party Wear",
    subCategory: "Party Wear",
    stitchedType: "Stitched",
    priceBDT: 18500,
    fabric: "Pure Crinkle Chiffon & Velvet Appliqué Lining",
    colors: [
      { name: "Orchid Rose", hex: "#C26092" },
      { name: "Powder Pink", hex: "#F4CFD6" },
    ],
    sizes: ["S", "M", "L"],
    stock: 11,
    availability: "In Stock",
    isNewArrival: false,
    isBestSeller: true,
    isFeatured: true,
    images: ["/photos/products/EQ-PW-005-1.jpg"],
    description:
      "Statement sleeveless Pakistani party jacket & inner bodice adorned with crystal latticework, sequin-tassel dupatta, and handworked hemline.",
    deliveryInfo: "Ready to ship across Bangladesh & Europe",
    rating: 4.9,
    reviewsCount: 25,
    swatchHex: "#F4CFD6",
    accentHex: "#C8A45D",
  },
  {
    id: "eq-un-006",
    brandId: "eq-attire",
    sku: "EQ-UN-006",
    name: "Gul-e-Lala Luxury Lawn 3-Piece",
    brand: "Crimson X Saira Shakira",
    category: "Luxury Unstitched Dresses",
    subCategory: "Regular Wear",
    stitchedType: "Unstitched",
    priceBDT: 7800,
    discountPriceBDT: 6950,
    fabric: "Swiss Voile & Embroidered Pure Lawn with Chiffon Dupatta",
    colors: [
      { name: "Ivory Cream", hex: "#F8F3EA" },
      { name: "Dusty Rose", hex: "#E7BAC4" },
    ],
    sizes: ["Unstitched (3.25m)"],
    stock: 22,
    availability: "In Stock",
    isNewArrival: true,
    isBestSeller: true,
    isFeatured: false,
    images: ["/photos/products/EQ-UN-006-1.jpg"],
    description:
      "Breathable signature Pakistani luxury lawn unstitched three-piece with Schiffli lace borders and digitally printed silk-chiffon dupatta.",
    deliveryInfo: "Dispatched within 24 hours • Optional custom stitching at our atelier",
    rating: 4.7,
    reviewsCount: 52,
    swatchHex: "#F8F3EA",
    accentHex: "#D4A5B0",
  },
  {
    id: "eq-un-007",
    brandId: "eq-attire",
    sku: "EQ-UN-007",
    name: "Sitara Zari Unstitched Party Suit",
    brand: "Asim Jofa Luxury",
    category: "Luxury Unstitched Dresses",
    subCategory: "Party Wear",
    stitchedType: "Unstitched",
    priceBDT: 12900,
    fabric: "Zari Organza & Raw Silk Trouser",
    colors: [
      { name: "Warm Champagne", hex: "#E5CFA5" },
      { name: "Almond Cream", hex: "#EFE4D6" },
    ],
    sizes: ["Unstitched (4.5m)"],
    stock: 15,
    availability: "In Stock",
    isNewArrival: true,
    isBestSeller: false,
    isFeatured: true,
    images: ["/photos/products/EQ-UN-007-1.jpg"],
    description:
      "Opulent unstitched party ensemble featuring embroidered organza panels, zari-bordered sleeves, and ready-to-drape net dupatta.",
    deliveryInfo: "Dispatched within 24 hours",
    rating: 4.8,
    reviewsCount: 16,
    swatchHex: "#E5CFA5",
    accentHex: "#B8934D",
  },
  {
    id: "eq-un-008",
    brandId: "eq-attire",
    sku: "EQ-UN-008",
    name: "Malka-e-Jahan Noir & Gold Bridal Couture",
    brand: "Hussain Rehar",
    category: "Luxury Unstitched Dresses",
    subCategory: "Bridal Wear",
    stitchedType: "Unstitched",
    priceBDT: 28500,
    discountPriceBDT: 25900,
    fabric: "Handworked Raw Silk, Velvet Patches & Tissue",
    colors: [
      { name: "Midnight & Gold", hex: "#2A2428" },
      { name: "Antique Ivory", hex: "#EDE2D0" },
    ],
    sizes: ["Unstitched Couture Box"],
    stock: 5,
    availability: "Low Stock",
    isNewArrival: false,
    isBestSeller: true,
    isFeatured: true,
    images: ["/photos/products/EQ-UN-008-1.jpg"],
    description:
      "Collector's evening bridal couture featuring antique champagne floral motifs over midnight silk with embroidered flared trousers and organza dupatta.",
    deliveryInfo: "Luxury keepsake box • 2–3 days nationwide",
    rating: 5.0,
    reviewsCount: 14,
    swatchHex: "#EDE2D0",
    accentHex: "#C8A45D",
  },
  {
    id: "eq-st-009",
    brandId: "eq-attire",
    sku: "EQ-ST-009",
    name: "Sadaf Ready-to-Wear Lawn Co-Ord",
    brand: "Eminent Queen's Daily",
    category: "Stitched Dresses",
    subCategory: "Regular Wear",
    stitchedType: "Stitched",
    priceBDT: 6400,
    fabric: "100% Combed Pakistani Cotton Lawn",
    colors: [
      { name: "Cream Pearl", hex: "#F7F1E7" },
      { name: "Soft Pink", hex: "#F5D7DC" },
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 18,
    availability: "In Stock",
    isNewArrival: true,
    isBestSeller: false,
    isFeatured: false,
    images: ["/photos/products/EQ-ST-009-1.jpg"],
    description:
      "Effortless tailored regular-wear stitched two-piece & dupatta with delicate pintuck yoke and pearl button cuffs.",
    deliveryInfo: "Ready to ship",
    rating: 4.8,
    reviewsCount: 31,
    swatchHex: "#F7F1E7",
    accentHex: "#D8B4BD",
  },
  {
    id: "eq-st-010",
    brandId: "eq-attire",
    sku: "EQ-ST-010",
    name: "Hooriya Terracotta & Mint Zardozi Gown",
    brand: "Zara Shahjahan Edit",
    category: "Stitched Dresses",
    subCategory: "Party Wear",
    stitchedType: "Stitched",
    priceBDT: 16900,
    discountPriceBDT: 14800,
    fabric: "Pure Silk Organza & Hand-Embellished Raw Silk",
    colors: [
      { name: "Terracotta Rust", hex: "#B15A3E" },
      { name: "Ice Mint Dupatta", hex: "#B7D5CE" },
    ],
    sizes: ["S", "M", "L"],
    stock: 8,
    availability: "In Stock",
    isNewArrival: false,
    isBestSeller: true,
    isFeatured: true,
    images: ["/photos/products/EQ-ST-010-1.jpg"],
    description:
      "Ready-to-wear front-open stitched party gown featuring silver-champagne botanical zardozi contrasted against a luminous ice-mint organza dupatta.",
    deliveryInfo: "Ready to ship • Trial available at Bashundhara Showroom",
    rating: 4.9,
    reviewsCount: 22,
    swatchHex: "#DFC8A2",
    accentHex: "#C8A45D",
  },
  {
    id: "eq-st-011",
    brandId: "eq-attire",
    sku: "EQ-ST-011",
    name: "Ruhani Champagne & Blush Bridal Kalidar",
    brand: "Eminent Queen's Atelier",
    category: "Stitched Dresses",
    subCategory: "Bridal Wear",
    stitchedType: "Stitched",
    priceBDT: 48500,
    fabric: "Pure Mesuri Tissue & Katan Lining with Net Dupatta",
    colors: [
      { name: "Champagne Mist", hex: "#C8C6B8" },
      { name: "Blush Petal", hex: "#F2C7D0" },
    ],
    sizes: ["S", "M", "L"],
    stock: 3,
    availability: "Low Stock",
    isNewArrival: true,
    isBestSeller: false,
    isFeatured: true,
    images: ["/photos/products/EQ-ST-011-1.jpg"],
    description:
      "16-panel stitched bridal kalidar embroidered in antique champagne tilla, pearl waist belt, and a sparkling powder-pink net dupatta.",
    deliveryInfo: "Complimentary alteration at Shop 123",
    rating: 5.0,
    reviewsCount: 11,
    swatchHex: "#E8D5B7",
    accentHex: "#C8A45D",
  },
  {
    id: "eq-ln-012",
    brandId: "eq-attire",
    sku: "EQ-LN-012",
    name: "Baroque Chantilly Summer Lawn",
    brand: "Baroque Pakistan",
    category: "Lawn Collection",
    subCategory: "Regular Wear",
    stitchedType: "Unstitched",
    priceBDT: 8400,
    fabric: "90/70 Swiss Lawn with Schiffli Dupatta",
    colors: [
      { name: "Porcelain Cream", hex: "#FAF5EC" },
      { name: "Powder Mauve", hex: "#DFC0CA" },
    ],
    sizes: ["Unstitched", "S", "M", "L"],
    stock: 19,
    availability: "In Stock",
    isNewArrival: true,
    isBestSeller: true,
    isFeatured: false,
    images: ["/photos/products/EQ-LN-012-1.jpg"],
    description:
      "Signature pastel Pakistani lawn with French-inspired Chantilly lace motifs and featherlight organza trims.",
    deliveryInfo: "24h Dhaka express",
    rating: 4.8,
    reviewsCount: 39,
    swatchHex: "#FAF5EC",
    accentHex: "#C8A45D",
  },
  {
    id: "eq-jw-013",
    brandId: "eq-attire",
    sku: "EQ-JW-013",
    name: "Mughal Polki & Pearl Bridal Choker Set",
    brand: "Eminent Queen's Jewelry",
    category: "Pakistani Jewellery",
    subCategory: "Bridal Wear",
    stitchedType: "Accessory",
    priceBDT: 14500,
    discountPriceBDT: 12500,
    fabric: "22k Champagne Gold Plated Brass, Kundan & Freshwater Pearls",
    colors: [
      { name: "Champagne Pearl", hex: "#DFC28C" },
      { name: "Rose Kundan", hex: "#E8B7C2" },
    ],
    sizes: ["Adjustable Free Size"],
    stock: 12,
    availability: "In Stock",
    isNewArrival: true,
    isBestSeller: true,
    isFeatured: true,
    images: ["/photos/products/EQ-JW-013-1.jpg"],
    description:
      "Hand-crafted Hyderabadi-Pakistani polki bridal choker paired with jhumka earrings, tikka, and passa.",
    deliveryInfo: "Velvet heritage box included",
    rating: 5.0,
    reviewsCount: 44,
    swatchHex: "#DFC28C",
    accentHex: "#FAF6F0",
  },
  {
    id: "eq-jw-014",
    brandId: "eq-attire",
    sku: "EQ-JW-014",
    name: "Noorani Chandbali & Bangles Pair",
    brand: "Eminent Queen's Jewelry",
    category: "Pakistani Jewellery",
    subCategory: "Party Wear",
    stitchedType: "Accessory",
    priceBDT: 5800,
    fabric: "Champagne Alloy, Meenakari & Pearl Drops",
    colors: [{ name: "Soft Gold", hex: "#D5B475" }],
    sizes: ["2.4", "2.6", "2.8"],
    stock: 16,
    availability: "In Stock",
    isNewArrival: false,
    isBestSeller: true,
    isFeatured: false,
    images: ["/photos/products/EQ-JW-014-1.jpg"],
    description:
      "Delicate crescent chandbali earrings matched with two sculpted champagne gold & pearl kadas.",
    deliveryInfo: "Velvet pouch • Same-day Dhaka dispatch",
    rating: 4.9,
    reviewsCount: 29,
    swatchHex: "#D5B475",
    accentHex: "#F5D7DC",
  },
  {
    id: "eq-sh-015",
    brandId: "eq-attire",
    sku: "EQ-SH-015",
    name: "Zari Khussa & Block Bridal Heels",
    brand: "Eminent Atelier Footwear",
    category: "Luxury Accessories (Shoes, Bags)",
    subCategory: "Bridal Wear",
    stitchedType: "Accessory",
    priceBDT: 6200,
    discountPriceBDT: 5400,
    fabric: "Cushioned Velvet & Hand-Embroidered Tilla Leather",
    colors: [
      { name: "Champagne Satin", hex: "#E4C997" },
      { name: "Blush Pearl", hex: "#F2D1D8" },
    ],
    sizes: ["36", "37", "38", "39", "40", "41"],
    stock: 20,
    availability: "In Stock",
    isNewArrival: true,
    isBestSeller: true,
    isFeatured: true,
    images: ["/photos/products/EQ-SH-015-1.jpg"],
    description:
      "Memory-foam cushioned Pakistani bridal heels & artisanal zardozi khussa crafted for effortless wedding comfort.",
    deliveryInfo: "Size exchange free within 7 days",
    rating: 4.8,
    reviewsCount: 37,
    swatchHex: "#E4C997",
    accentHex: "#C8A45D",
  },
  {
    id: "eq-bg-016",
    brandId: "eq-attire",
    sku: "EQ-BG-016",
    name: "Queen's Pearl & Champagne Minaudière Clutch",
    brand: "Eminent Atelier Bags",
    category: "Luxury Accessories (Shoes, Bags)",
    subCategory: "Party Wear",
    stitchedType: "Accessory",
    priceBDT: 4950,
    fabric: "Hand-Beaded Satin Silk with Champagne Metal Clasp",
    colors: [
      { name: "Ivory Pearl", hex: "#F5EFE6" },
      { name: "Powder Pink", hex: "#F3CCD4" },
    ],
    sizes: ["One Size (Fits Pro Max Phone)"],
    stock: 15,
    availability: "In Stock",
    isNewArrival: true,
    isBestSeller: true,
    isFeatured: true,
    images: ["/photos/products/EQ-BG-016-1.jpg"],
    description:
      "Hard-shell bridal & party clutch embellished with micro pearls and detachable champagne chain strap.",
    deliveryInfo: "Dust bag included",
    rating: 4.9,
    reviewsCount: 31,
    swatchHex: "#F5EFE6",
    accentHex: "#C8A45D",
  },
  {
    id: "eq-pj-017",
    brandId: "eq-attire",
    sku: "EQ-PJ-017",
    name: "Shahi Ivory Chikankari Panjabi & Koti",
    brand: "RS Royal Menswear",
    category: "Panjabi Collections",
    subCategory: "Bridal Wear",
    stitchedType: "Stitched",
    priceBDT: 9800,
    discountPriceBDT: 8900,
    fabric: "Egyptian Giza Cotton & Silk Blend Koti",
    colors: [
      { name: "Royal Cream", hex: "#F6EFE4" },
      { name: "Sand Champagne", hex: "#E1CCA7" },
    ],
    sizes: ["38", "40", "42", "44"],
    stock: 13,
    availability: "In Stock",
    isNewArrival: true,
    isBestSeller: false,
    isFeatured: true,
    images: ["/photos/products/EQ-PJ-017-1.jpg"],
    description:
      "Tailored festive & nikah Panjabi with tonal chikankari collar, antique metal buttons, and optional champagne jacquard koti.",
    deliveryInfo: "Showroom fitting & 24h Dhaka courier",
    rating: 4.9,
    reviewsCount: 18,
    swatchHex: "#F6EFE4",
    accentHex: "#C8A45D",
  },
];

export interface LookSet {
  id: string;
  title: string;
  occasion: string;
  tagline: string;
  dressId: string;
  jewelleryId: string;
  shoesId: string;
  clutchId: string;
  bundleDiscountPct: number;
  imageSlot: string;
}

export const TRY_THE_LOOK_SETS: LookSet[] = [
  {
    id: "look-nikah",
    title: "The Royal Walima Ensemble",
    occasion: "Bridal & Reception",
    tagline: "Ivory & Champagne Zardozi paired with Mughal Polki, bridal heels & pearl minaudière.",
    dressId: "eq-br-001",
    jewelleryId: "eq-jw-013",
    shoesId: "eq-sh-015",
    clutchId: "eq-bg-016",
    bundleDiscountPct: 8,
    imageSlot: "/photos/products/EQ-BR-001-1.jpg",
  },
  {
    id: "look-dawat",
    title: "The Champagne Soirée Look",
    occasion: "Pakistani Party Wear",
    tagline: "Champagne Kalidar & Powder Pink dupatta styled with Chandbali drops, heels & clutch.",
    dressId: "eq-st-011",
    jewelleryId: "eq-jw-014",
    shoesId: "eq-sh-015",
    clutchId: "eq-bg-016",
    bundleDiscountPct: 10,
    imageSlot: "/photos/products/EQ-ST-011-1.jpg",
  },
  {
    id: "look-nikah-semi",
    title: "The Blush Nikah Edit",
    occasion: "Semi-Bridal & Holud",
    tagline: "Lilac-Blush bridal Anarkali balanced with luminous pearl kundan and ivory heels.",
    dressId: "eq-br-002",
    jewelleryId: "eq-jw-013",
    shoesId: "eq-sh-015",
    clutchId: "eq-bg-016",
    bundleDiscountPct: 8,
    imageSlot: "/photos/products/EQ-BR-002-1.jpg",
  },
];

export interface CustomerReview {
  id: string;
  name: string;
  city: string;
  product: string;
  rating: number;
  quote: string;
  verified: boolean;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    name: "Tasnim Chowdhury",
    city: "Bashundhara R/A, Dhaka",
    product: "Noor-e-Sahar Ivory Zardozi Bridal Gown",
    rating: 5,
    quote:
      "Visited Shop 123 at Rupayan Shopping Square after seeing the 3D showroom online—the real marbling, champagne arch displays, and handwork look even more breathtaking in person.",
    verified: true,
  },
  {
    id: "rev-2",
    name: "Farhana Rahman",
    city: "Gulshan, Dhaka",
    product: "Mahoor Pistachio & Rose Zari Couture",
    rating: 5,
    quote:
      "The Try-the-Look matching clutch and chandbali recommendation saved me hours. Everything arrived in silk dust bags within 24 hours.",
    verified: true,
  },
  {
    id: "rev-3",
    name: "Nadia Karim",
    city: "Sylhet",
    product: "Gul-e-Lala Luxury Lawn 3-Piece",
    rating: 5,
    quote:
      "Authentic Pakistani designer fabric, soft powder-pink palette, and zero compromise on finishing.",
    verified: true,
  },
  {
    id: "rev-4",
    name: "Zoya Siddiqui",
    city: "London, UK (EUR Checkout)",
    product: "Zarqa Ivory Pearl Angrakha Semi-Bridal",
    rating: 5,
    quote:
      "Ordered in Euro pricing for my sister's nikah in Dhaka. Tracking updates via email and SMS at every stage were seamless.",
    verified: true,
  },
];

export interface PromoCode {
  code: string;
  discountPct: number;
  minSpendBDT: number;
  active: boolean;
  label: string;
}

export const INITIAL_PROMOS: PromoCode[] = [
  { code: "QUEEN10", discountPct: 10, minSpendBDT: 5000, active: true, label: "10% Royal Welcome" },
  { code: "BRIDAL15", discountPct: 15, minSpendBDT: 40000, active: true, label: "15% Bridal Couture Privilege" },
  { code: "SHOWROOM5", discountPct: 5, minSpendBDT: 2000, active: true, label: "5% Bashundhara Atelier Offer" },
];

export const DELIVERY_RATES_BDT = {
  dhaka: 120,
  outsideDhaka: 220,
  international: 3500,
};
