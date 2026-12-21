"use client";

import { motion } from "motion/react";
import { FadeInProps } from "./types";

const hidden = { opacity: 0, y: 8 };
const visible = { opacity: 1, y: 0 };

export const FadeIn = ({
  children,
  as = "div",
  className,
  delay = 0,
  inView = false,
}: FadeInProps) => {
  const Component = motion[as];

  return (
    <Component
      className={className + " will-change-[opacity,transform]"}
      initial={hidden}
      {...(inView
        ? { whileInView: visible, viewport: { once: true, amount: 0.2 } }
        : { animate: visible })}
      transition={{ duration: 0.6, ease: "easeInOut", delay }}
    >
      {children}
    </Component>
  );
};
