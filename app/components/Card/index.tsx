import Image from "next/image";
import Link from "next/link";
import { CardProps } from "./types";
import { FadeIn } from "../FadeIn";

export const Card = ({
  image,
  title,
  description,
  href,
  delay = 0.1,
}: CardProps) => {
  const content = (
    <>
      <div className="isolate overflow-hidden rounded-lg border border-olive-950/5 bg-olive-950/2 shadow-sm dark:border-olive-50/5 dark:bg-olive-50/2">
        <Image src={image} alt={title} />
      </div>

      {description && (
        <>
          <h2
            className={`pt-2 font-semibold transition-colors duration-400 ease-in-out ${
              href
                ? "underline decoration-olive-300 underline-offset-2 dark:decoration-olive-600"
                : ""
            }`}
          >
            {title}
          </h2>

          <p className="font-light text-olive-600 dark:text-olive-400">
            {description}
          </p>
        </>
      )}
    </>
  );

  const cardClass =
    "flex flex-col can-hover:transition-[opacity,filter] can-hover:duration-400 can-hover:ease-in-out can-hover:group-has-[div:hover]:opacity-75 can-hover:group-has-[div:hover]:blur-2xs hover:opacity-100! hover:blur-none! active:scale-100!";

  return (
    <li className="list-none">
      <FadeIn delay={delay} inView>
        {href ? (
          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cardClass}
          >
            {content}
          </Link>
        ) : (
          <div className={cardClass}>{content}</div>
        )}
      </FadeIn>
    </li>
  );
};
