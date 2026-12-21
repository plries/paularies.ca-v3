import type { MetadataRoute } from "next";
import { SITE } from "./metadata";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE.URL}/sitemap.xml`,
    host: SITE.URL,
  };
}
