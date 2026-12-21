"use client";

import Link from "next/link";
import { FadeIn } from "../FadeIn";
import { FOOTER_CONST } from "./const";
import { useFooter } from "./useFooter";

export const Footer = () => {
  const hook = useFooter();

  return (
    <footer key={hook.section}>
      <ul className="group flex flex-row justify-between">
        {FOOTER_CONST.SOCIALS.map((social, index) => (
          <FadeIn key={index} inView delay={(index + 1) * 0.1}>
            <li>
              <Link
                href={social.URL}
                className="can-hover:group-has-[a:hover]:opacity-75 flex w-fit items-center gap-1 duration-300 ease-in-out hover:opacity-100!"
              >
                <social.ICON />

                {social.NAME}
              </Link>
            </li>
          </FadeIn>
        ))}
      </ul>
    </footer>
  );
};
