import type { MetadataRoute } from "next";
import { SITE } from "./metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE.ROUTES.map((route) => ({
    url: `${SITE.URL}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
