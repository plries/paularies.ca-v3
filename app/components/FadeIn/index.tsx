"use client";

import { motion, type TargetAndTransition } from "motion/react";
import { FadeInProps } from "./types";

const duration = 0.6;
const hidden = { opacity: 0, y: 8, filter: "blur(2px)" };

export const FadeIn = ({
  children,
  as = "div",
  className,
  delay = 0,
  inView = false,
}: FadeInProps) => {
  const Component = motion[as];

  const total = duration + delay;
  const visible: TargetAndTransition = {
    opacity: [0, 0, 1],
    y: [8, 8, 0],
    filter: ["blur(2px)", "blur(2px)", "blur(0px)"],
    transition: {
      duration: total,
      times: [0, delay / total, 1],
      ease: ["linear", "easeInOut"],
    },
  };

  return (
    <Component
      className={`${className ?? ""} will-change-[opacity,transform,filter]`}
      initial={hidden}
      {...(inView
        ? { whileInView: visible, viewport: { once: true, amount: 0.2 } }
        : { animate: visible })}
    >
      {children}
    </Component>
  );
};
