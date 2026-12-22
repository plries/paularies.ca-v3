"use client";

import Link from "next/link";
import { FadeIn } from "../FadeIn";
import { FOOTER_CONST } from "./const";
import { useFooter } from "./useFooter";

export const Footer = () => {
  const hook = useFooter();

  return (
    <footer key={hook.section}>
      <div className="group flex flex-row items-center justify-between gap-2">
        <ul className="contents">
          {FOOTER_CONST.SOCIALS.map((social, index) => (
            <FadeIn key={index} inView delay={(index + 1) * 0.1}>
              <li>
                <Link
                  href={social.URL}
                  className="can-hover:group-has-[a:hover]:opacity-75 flex w-fit items-center gap-1 duration-400 ease-in-out hover:opacity-100!"
                >
                  <social.ICON />

                  {social.NAME}
                </Link>
              </li>
            </FadeIn>
          ))}
        </ul>

        <FadeIn inView delay={(FOOTER_CONST.SOCIALS.length + 1) * 0.1}>
          <button
            className="cursor-pointer rounded-lg p-2 transition-colors duration-400 ease-in-out hover:bg-olive-950/5 dark:hover:bg-olive-50/10"
            onClick={() => hook.toggleTheme()}
          >
            <span className="contents dark:hidden">
              {FOOTER_CONST.BUTTONS.THEME.LIGHT.ICON}
              <span className="sr-only">
                {FOOTER_CONST.BUTTONS.THEME.LIGHT.LABEL}
              </span>
            </span>

            <span className="hidden dark:contents">
              {FOOTER_CONST.BUTTONS.THEME.DARK.ICON}
              <span className="sr-only">
                {FOOTER_CONST.BUTTONS.THEME.DARK.LABEL}
              </span>
            </span>
          </button>
        </FadeIn>
      </div>
    </footer>
  );
};
