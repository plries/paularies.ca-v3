"use client";
import { useEffect } from "react";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { ReactLenis } from "lenis/react";

export const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  return (
    <ReactLenis root options={{ lerp: 0.05 }}>
      <div className="mx-auto min-h-screen max-w-300 p-4">{children}</div>
    </ReactLenis>
  );
};
