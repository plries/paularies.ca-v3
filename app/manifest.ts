import type { MetadataRoute } from "next";
import { SITE } from "./metadata";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.NAME,
    short_name: SITE.NAME,
    description: SITE.DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: SITE.COLORS.LIGHT,
    theme_color: SITE.COLORS.LIGHT,
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { src: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { src: "/apple-touch-icon.png", sizes: "250x251", type: "image/png" },
    ],
  };
}
