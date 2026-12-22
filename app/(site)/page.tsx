import Image from "next/image";
import { HOME_CONST } from "./const";
import { FadeIn } from "../components";

export { metadata } from "./metadata";

export default function HomePage() {
  return (
    <>
      <h1 className="sr-only">{HOME_CONST.TITLE}</h1>

      <p className="whitespace-pre-line">{HOME_CONST.DESCRIPTION}</p>

      <div className="grid grid-cols-3 gap-2">
        <FadeIn delay={0.1} inView>
          <Image
            src={HOME_CONST.IMAGES.TOFINO.SRC}
            alt={HOME_CONST.IMAGES.TOFINO.ALT}
            loading="eager"
            className="h-full w-full rounded-lg border border-olive-950/5 object-cover shadow-sm dark:border-olive-50/5"
          />
        </FadeIn>

        <FadeIn delay={0.2} inView className="col-span-2">
          <Image
            src={HOME_CONST.IMAGES.SHIBUYA.SRC}
            alt={HOME_CONST.IMAGES.SHIBUYA.ALT}
            loading="eager"
            className="col-span-2 h-full w-full rounded-lg border border-olive-950/5 object-cover shadow-sm dark:border-olive-50/5"
          />
        </FadeIn>
      </div>
    </>
  );
}
