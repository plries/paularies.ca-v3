"use client";
import { useEffect } from "react";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";

export const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.05 }}>
        <div className="mx-auto min-h-screen max-w-300 p-4">{children}</div>
        <div
          className="mask-gradient bg-greyscale-50/50 dark:bg-greyscale-950/50 pointer-events-none fixed bottom-0 left-0 h-24 w-screen backdrop-blur-md"
          aria-hidden="true"
        />
      </ReactLenis>
    </MotionConfig>
  );
};
