// import { Analytics } from "@vercel/analytics/next";
import { Wrapper } from "./components";
import { manrope, instrumentSerif, dmMono } from "./fonts";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${instrumentSerif.variable} ${dmMono.variable} bg-olive-200 dark:bg-olive-800`}
      suppressHydrationWarning
    >
      <head>
        <script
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
      <body>
        <Wrapper>{children}</Wrapper>
        {/* <Analytics /> */}
      </body>
    </html>
  );
}
