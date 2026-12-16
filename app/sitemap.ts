import type { MetadataRoute } from "next";
import { INITIAL_PRODUCTS } from "@/lib/data";

/**
 * Generates XML sitemap entries for the storefront, admin portal, and all product detail pages.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://eminentqueensattire.com";
  const productUrls = INITIAL_PRODUCTS.map((p) => ({
    url: `${base}/product/${p.id}`,
    lastModified: new Date(),
  }));

  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/admin`, lastModified: new Date() },
    ...productUrls,
  ];
}
