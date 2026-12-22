import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { Wrapper } from "./components";
import { JsonLd } from "./jsonLd";
import { manrope, instrumentSerif, dmMono } from "./fonts";
import "./globals.css";

export { metadata, viewport } from "./metadata";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${instrumentSerif.variable} ${dmMono.variable} bg-olive-50 transition-colors duration-400 ease-in-out dark:bg-olive-950`}
      suppressHydrationWarning
    >
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            (function() {
              const theme = localStorage.getItem("theme") || 
                (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
              if (theme === "dark") {
                document.documentElement.classList.add("dark");
              } else {
                document.documentElement.classList.remove("dark");
              }
            })();
          `,
          }}
        />
      </head>
      <body className="transition-[filter,scale] duration-400 ease-in-out">
        <JsonLd />
        <Wrapper>{children}</Wrapper>
        <Analytics />
      </body>
    </html>
  );
}
