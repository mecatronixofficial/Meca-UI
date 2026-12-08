import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/seo";

/**
 * robots.txt — controls crawling, not indexing.
 *
 * - /api/ is the only path blocked: JSON endpoints, nothing worth crawling.
 * - /preview/[id] (personal website previews) is deliberately NOT blocked. Those
 *   pages send `noindex, nofollow`; a crawler has to be allowed to fetch a page to
 *   see that tag. Blocking them here would let a shared preview link get indexed
 *   as a bare URL.
 * - /og stays crawlable so social bots that obey robots.txt can load share images.
 * - The admin panel is not part of this app, so it isn't listed (listing it would
 *   only advertise it).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
