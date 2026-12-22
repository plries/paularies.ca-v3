"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { NAV_CONST } from "./const";
import { PaWordmark } from "@/public/logo/PaWordmark";
import { PaStar } from "@/public/logo/PaStar";
import { useNav } from "./useNav";

export const Nav = () => {
  const hook = useNav();

  return (
    <div className="group sticky top-4 z-10 w-full self-start">
      <motion.nav
        className="relative flex flex-col gap-4 md:gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/"
            className="flex w-fit items-center gap-2 duration-400 ease-in-out"
          >
            <span className="motion-safe:animate-[spin_12s_linear_infinite]">
              <PaStar />
            </span>
            <PaWordmark />

            <span className="sr-only">{NAV_CONST.TITLE}</span>
          </Link>
        </div>

        <ul className="flex flex-row justify-between md:flex-col">
          {NAV_CONST.LINKS.map((link) => (
            <li key={link.url}>
              <Link
                aria-current={link.label === hook.section ? "page" : undefined}
                href={link.url}
                className={
                  "can-hover:group-has-[a:hover]:opacity-75 flex w-fit items-center gap-1 duration-400 ease-in-out hover:opacity-100! " +
                  (link.label === hook.section ? "opacity-100!" : "opacity-75")
                }
              >
                {link.label === hook.section &&
                  NAV_CONST.ICONS[hook.section as keyof typeof NAV_CONST.ICONS]}
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div
          className="absolute -z-10 -m-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] bg-linear-to-b from-olive-50 to-transparent transition-colors duration-400 ease-in-out dark:from-olive-950"
          aria-hidden="true"
        />
      </motion.nav>
    </div>
  );
};
