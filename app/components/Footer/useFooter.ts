import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export const useFooter = () => {
  const pathname = usePathname();
  const section = pathname.split("/")[1];

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      const storedTheme = localStorage.getItem("theme");
      if (storedTheme) return storedTheme as "light" | "dark";

      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }

    return "light";
  });

  const previous = useRef({ theme, section });

  const pageTransition = (themeChanged: boolean = false) => {
    const main = document.querySelector("main");

    if (main) {
      if (themeChanged) {
        document.body.classList.add("blur-xs");
        document.body.classList.add("scale-99");
      } else {
        main.classList.add("blur-xs");
      }

      setTimeout(() => {
        if (themeChanged) {
          document.body.classList.remove("blur-xs");
          document.body.classList.remove("scale-99");
        } else {
          main.classList.remove("blur-xs");
        }
      }, 400);
    }
  };

  useEffect(() => {
    const root = document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  useEffect(() => {
    const { current } = previous;

    if (current.theme === theme && current.section === section) return;

    const themeChanged = current.theme !== theme;
    previous.current = { theme, section };

    pageTransition(themeChanged);
  }, [theme, section]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem("theme")) {
        setTheme(e.matches ? "dark" : "light");
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const toggleTheme = () => {
    setTheme((prevtheme) => (prevtheme === "light" ? "dark" : "light"));
  };

  return {
    section,
    toggleTheme,
  };
};
