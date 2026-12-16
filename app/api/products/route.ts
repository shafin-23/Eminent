import { NextResponse } from "next/server";
import { INITIAL_PRODUCTS } from "@/lib/data";

// GET /api/products?category=&subCategory=&stitchedType=&sort=price-asc|price-desc|newest|best-selling
// Structured for drop-in replacement with PostgreSQL/MySQL + Prisma/Drizzle queries.
/**
 * GET /api/products — Filters and sorts the product catalogue by category, occasion,
 * stitched format, and price range (ready to swap for PostgreSQL/MySQL queries).
 */
export function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const category = sp.get("category");
  const subCategory = sp.get("subCategory");
  const stitchedType = sp.get("stitchedType");
  const min = Number(sp.get("min") ?? 0);
  const max = Number(sp.get("max") ?? Infinity);

  let items = INITIAL_PRODUCTS.filter((p) => {
    const price = p.discountPriceBDT ?? p.priceBDT;
    if (category && category !== "All" && p.category !== category) return false;
    if (subCategory && subCategory !== "All" && p.subCategory !== subCategory) return false;
    if (stitchedType && stitchedType !== "All" && p.stitchedType !== stitchedType) return false;
    if (price < min || price > max) return false;
    return true;
  });

  const sort = sp.get("sort");
  if (sort === "price-asc") items = [...items].sort((a, b) => (a.discountPriceBDT ?? a.priceBDT) - (b.discountPriceBDT ?? b.priceBDT));
  if (sort === "price-desc") items = [...items].sort((a, b) => (b.discountPriceBDT ?? b.priceBDT) - (a.discountPriceBDT ?? a.priceBDT));

  return NextResponse.json({
    brand: "Eminent Queen's Attire",
    count: items.length,
    products: items,
  });
}
