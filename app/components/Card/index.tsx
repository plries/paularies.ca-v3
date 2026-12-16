import Image from "next/image";
import { CardProps } from "./types";
import Link from "next/link";

export const Card = ({ image, title, description, href }: CardProps) => {
  const content = (
    <>
      <Image
        src={image}
        alt={title}
        className="rounded-xl bg-olive-950/2 dark:bg-olive-50/2"
      />

      <p
        className={`pt-2 font-semibold ${
          href
            ? "underline decoration-olive-300 underline-offset-2 dark:decoration-olive-600"
            : ""
        }`}
      >
        {title}
      </p>

      <p className="text-sm! font-light tracking-normal text-olive-600 dark:text-olive-400">
        {description}
      </p>
    </>
  );

  const cardClass =
    "flex flex-col transition-opacity group-has-[a:hover]:opacity-50 hover:opacity-100!";

  return href ? (
    <Link href={href} target="_blank" className={cardClass}>
      {content}
    </Link>
  ) : (
    <div className={cardClass}>{content}</div>
  );
};
