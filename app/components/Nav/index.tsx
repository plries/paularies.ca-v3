"use client";

import Link from "next/link";
import { NAV_CONST } from "./const";
import { PaWordmark } from "@/public/logo/PaWordmark";
import { PaStar } from "@/public/logo/PaStar";
import { useNav } from "./useNav";

export const Nav = () => {
  const hook = useNav();

  return (
    <div className="group sticky top-4 z-10 w-full self-start">
      <nav className="relative flex flex-col gap-2">
        <Link
          href="/"
          className={
            "flex w-fit items-center gap-2 duration-300 ease-in-out can-hover:group-has-[a:hover]:opacity-75 hover:opacity-100! " +
            (!!hook.section ? "opacity-75" : "opacity-100!")
          }
        >
          <span className="motion-safe:animate-[spin_12s_linear_infinite]">
            <PaStar />
          </span>
          <PaWordmark />

          <span className="sr-only">{NAV_CONST.TITLE}</span>
        </Link>

        <ul className="flex flex-row justify-between md:flex-col">
          {NAV_CONST.LINKS.map((link) => (
            <li key={link.url}>
              <Link
                aria-current={link.label === hook.section ? "page" : undefined}
                href={link.url}
                className={
                  "flex w-fit items-center gap-1 duration-300 ease-in-out can-hover:group-has-[a:hover]:opacity-75 hover:opacity-100! " +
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
          className="mask-to-b-gradient absolute -z-10 -m-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] bg-olive-50 backdrop-blur-md dark:bg-olive-950"
          aria-hidden="true"
        />
      </nav>
    </div>
  );
};
