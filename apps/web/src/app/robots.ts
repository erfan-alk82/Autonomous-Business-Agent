import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // The product preview runs on mock data and should not be indexed.
    rules: { userAgent: "*", allow: "/", disallow: "/app" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
