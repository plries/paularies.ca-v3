"use client";

import React from "react";
import Link from "next/link";
import { TimelineProps } from "./types";
import { ArrowUpRightIcon } from "@phosphor-icons/react";

export const Timeline = ({ title, companies, date }: TimelineProps) => {
  return (
    <div className="flex flex-row gap-6">
      <p className="w-32 text-sm! font-light text-olive-600 dark:text-olive-400">
        {date}
      </p>

      <div className="flex flex-row gap-1">
        <p className="text-sm!">{title}</p>

        {companies && (
          <>
            <p className="text-sm! font-light text-olive-600 dark:text-olive-400">
              at
            </p>

            {companies.map((c, i) => (
              <React.Fragment key={i}>
                <Link
                  className="group flex items-center gap-0.5 text-sm! underline decoration-olive-300 underline-offset-2 dark:decoration-olive-600"
                  href={c.href}
                >
                  {c.name}

                  <ArrowUpRightIcon className="size-3! text-olive-300 transition-colors duration-300 ease-in-out group-hover:text-olive-800 dark:text-olive-600 dark:group-hover:text-olive-200" />
                </Link>

                <p className="text-sm! font-light text-olive-600 dark:text-olive-400">
                  {i < companies.length - 1 && " and "}
                </p>
              </React.Fragment>
            ))}
          </>
        )}
      </div>
    </div>
  );
};
