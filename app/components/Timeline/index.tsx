"use client";

import React from "react";
import Link from "next/link";
import { TimelineProps } from "./types";
import { ArrowUpRightIcon } from "@phosphor-icons/react";

export const Timeline = ({ title, companies, time }: TimelineProps) => {
  return (
    <li className="flex flex-row gap-6">
      <time
        dateTime={`${time.start} - ${time.end}`}
        className="flex min-w-32 gap-1 font-light text-nowrap text-olive-600 dark:text-olive-400"
      >
        <span className="inline-block min-w-14">{time.start}</span>-
        <span className="inline-block min-w-14 pl-1">{time.end}</span>
      </time>

      <div className="flex flex-row flex-wrap gap-1">
        <p className="transition-colors duration-400 ease-in-out">{title}</p>

        {companies && (
          <>
            <span className="font-light text-olive-600 transition-colors duration-400 ease-in-out dark:text-olive-400">
              at
            </span>

            {companies.map((c, i) => (
              <React.Fragment key={i}>
                <Link
                  className="group flex items-center gap-0.5 underline decoration-olive-300 underline-offset-2 transition-[colors,transform] duration-400 ease-in-out dark:decoration-olive-600"
                  href={c.href}
                >
                  {c.name}

                  <ArrowUpRightIcon
                    className="text-olive-300 transition-colors duration-400 ease-in-out group-hover:text-olive-800 dark:text-olive-600 dark:group-hover:text-olive-200"
                    aria-hidden="true"
                  />
                </Link>

                <span className="font-light text-olive-600 transition-colors duration-400 ease-in-out dark:text-olive-400">
                  {i < companies.length - 1 && " and "}
                </span>
              </React.Fragment>
            ))}
          </>
        )}
      </div>
    </li>
  );
};
