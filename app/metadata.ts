import type { Metadata, Viewport } from "next";

export const SITE = {
  URL: "https://paularies.ca",
  NAME: "paul aries",
  DESCRIPTION:
    "paul aries · developer + designer based in vancouver bc.",
  ROUTES: ["", "/web", "/design", "/mixing", "/info"],
  SOCIALS: [
    "https://github.com/plries",
    "https://www.linkedin.com/in/paularies/",
    "https://www.instagram.com/plries/",
    "https://www.youtube.com/@plries",
  ],
  COLORS: {
    LIGHT: "#fbfbf9",
    DARK: "#0f0f0c",
  },
  OG_IMAGE: {
    url: "/images/shibuya.jpg",
    width: 1000,
    height: 714,
    alt: "paul aries",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.URL),
  title: {
    default: SITE.NAME,
    template: `%s · ${SITE.NAME}`,
  },
  description: SITE.DESCRIPTION,
  applicationName: SITE.NAME,
  authors: [{ name: SITE.NAME, url: SITE.URL }],
  creator: SITE.NAME,
  keywords: [
    "paul aries",
    "plries",
    "nedned",
    "developer",
    "designer",
    "design engineer",
    "mixing",
    "dj",
    "portfolio",
    "vancouver",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "/",
    siteName: SITE.NAME,
    title: SITE.NAME,
    description: SITE.DESCRIPTION,
    images: [SITE.OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.NAME,
    description: SITE.DESCRIPTION,
    images: [SITE.OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: SITE.COLORS.LIGHT },
    { media: "(prefers-color-scheme: dark)", color: SITE.COLORS.DARK },
  ],
};

export const createPageMetadata = ({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata => {
  const fullTitle = title ? `${title} | ${SITE.NAME}` : SITE.NAME;

  return {
    title: title ?? { absolute: SITE.NAME },
    description,
    alternates: { canonical: path },
    openGraph: {
      ...metadata.openGraph,
      url: path,
      title: fullTitle,
      description,
    },
    twitter: {
      ...metadata.twitter,
      title: fullTitle,
      description,
    },
  };
};
