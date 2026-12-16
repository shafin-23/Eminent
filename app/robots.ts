import type { MetadataRoute } from "next";

/**
 * Configures crawler permissions for search engines while excluding the /admin route.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/admin",
    },
    sitemap: "https://eminentqueensattire.com/sitemap.xml",
  };
}
