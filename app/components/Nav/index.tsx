"use client";

import Link from "next/link";
import { NAV_CONST } from "./const";
import { PaWordmark } from "@/public/logo/PaWordmark";
import { PaStar } from "@/public/logo/PaStar";
import { useNav } from "./useNav";

export const Nav = () => {
  const hook = useNav();

  return (
    <div className="group top-4 flex flex-col gap-2 md:fixed">
      <Link
        href="/"
        className={
          "flex w-fit items-center gap-2 duration-300 ease-in-out group-has-[a:hover]:opacity-75 hover:opacity-100! " +
          (!!hook.section ? "opacity-75" : "opacity-100!")
        }
      >
        <span className="motion-safe:animate-[spin_12s_linear_infinite]">
          <PaStar />
        </span>
        <PaWordmark />
      </Link>

      <ul>
        {NAV_CONST.LINKS.map((link) => (
          <li key={link.url}>
            <Link
              href={link.url}
              className={
                "flex w-fit items-center gap-1 duration-300 ease-in-out group-has-[a:hover]:opacity-75 hover:opacity-100! " +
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
    </div>
  );
};
