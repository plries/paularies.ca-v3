import Image from "next/image";
import Link from "next/link";
import { CardProps } from "./types";
import { FadeIn } from "../FadeIn";

export const Card = ({
  image,
  title,
  description,
  href,
  type = "image",
  delay = 0.1,
}: CardProps) => {
  const content = (
    <>
      <div className="overflow-hidden rounded-lg border border-olive-950/5 bg-olive-950/2 shadow-sm dark:border-olive-50/5 dark:bg-olive-50/2">
        {type === "image" && image && title && (
          <Image src={image} alt={title} />
        )}

        {type === "video" && href && (
          <iframe
            width="100%"
            src={href}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            className="aspect-video w-full"
            title={title}
            loading="lazy"
          />
        )}
      </div>

      {description && (
        <>
          <h2
            className={`pt-2 font-semibold ${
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
    "flex flex-col transition-opacity duration-300 ease-in-out can-hover:group-has-[div:hover]:opacity-75 hover:opacity-100!";

  return (
    <FadeIn as="li" delay={delay} inView className="list-none">
      {href && type === "image" ? (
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
  );
};
