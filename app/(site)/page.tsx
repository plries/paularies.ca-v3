import Image from "next/image";
import { HOME_CONST } from "./const";
import { FadeIn } from "../components";

export { metadata } from "./metadata";

export default function HomePage() {
  return (
    <>
      <h1 className="sr-only">{HOME_CONST.TITLE}</h1>

      <div className="grid grid-cols-3 gap-2">
        <FadeIn delay={0.1} inView>
          <Image
            src={HOME_CONST.IMAGES.TOFINO.SRC}
            alt={HOME_CONST.IMAGES.TOFINO.ALT}
            loading="lazy"
            className="h-full w-full rounded-lg border border-olive-950/5 object-cover shadow-sm dark:border-olive-50/5"
          />
        </FadeIn>

        <FadeIn delay={0.2} inView className="col-span-2">
          <Image
            src={HOME_CONST.IMAGES.SHIBUYA.SRC}
            alt={HOME_CONST.IMAGES.SHIBUYA.ALT}
            loading="lazy"
            className="col-span-2 h-full w-full rounded-lg border border-olive-950/5 object-cover shadow-sm dark:border-olive-50/5"
          />
        </FadeIn>
      </div>

      <div className="relative bg-olive-50 dark:bg-olive-950">
        <p className="absolute top-0 left-0 whitespace-pre-line">
          {HOME_CONST.DESCRIPTION}
        </p>

        <FadeIn
          delay={0.3}
          inView
          className="aspect-video w-full bg-[url('/images/ascii/light.jpg')] bg-cover bg-bottom opacity-50 mix-blend-darken dark:bg-[url('/images/ascii/dark.jpg')] dark:mix-blend-lighten"
        />
      </div>
    </>
  );
}
