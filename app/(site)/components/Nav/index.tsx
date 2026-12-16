"use client";

import Link from "next/link";
import { SITE_CONST } from "../../const";
import { PaWordmark } from "@/public/logo/PaWordmark";
import { PaStar } from "@/public/logo/PaStar";
import { useNav } from "./useNav";

export const Nav = () => {
  const hook = useNav();

  return (
    <div className="flex flex-col gap-2">
      <Link href="/" className="flex items-center gap-2">
        <span className="motion-safe:animate-[spin_12s_linear_infinite]">
          <PaStar />
        </span>
        <PaWordmark />
      </Link>

      <ul>
        {SITE_CONST.LINKS.map((link) => (
          <li key={link.url}>
            <Link href={link.url} className="flex items-center gap-1">
              {link.label === hook.section &&
                SITE_CONST.ICONS[hook.section as keyof typeof SITE_CONST.ICONS]}
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <span className="mt-auto pt-6"></span>
    </div>
  );
};
