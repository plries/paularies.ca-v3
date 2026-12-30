import Image from "next/image";
import { INFO_CONST } from "./const";
import { FadeIn } from "@/app/components/FadeIn";
import { Timeline } from "@/app/components/Timeline";

export { metadata } from "./metadata";

export default function InfoPage() {
  return (
    <>
      <h1 className="sr-only">{INFO_CONST.TITLE}</h1>

      <p className="whitespace-pre-line">{INFO_CONST.DESCRIPTION}</p>

      <ol className="flex flex-col gap-2 md:gap-0">
        {INFO_CONST.EXPERIENCE.map((experience, index) => (
          <Timeline key={index} {...experience} />
        ))}
      </ol>

      <div className="grid grid-cols-3 gap-2">
        <FadeIn
          className="col-span-2 overflow-hidden rounded-lg border border-olive-950/5 shadow-sm dark:border-olive-50/5"
          inView
          delay={0.1}
        >
          <Image
            src={INFO_CONST.IMAGES.FAM.SRC}
            alt={INFO_CONST.IMAGES.FAM.ALT}
            className="h-full w-full object-cover"
          />
        </FadeIn>

        <FadeIn
          className="overflow-hidden rounded-lg border border-olive-950/5 shadow-sm dark:border-olive-50/5"
          inView
          delay={0.2}
        >
          <Image
            src={INFO_CONST.IMAGES.ROADTRIP.SRC}
            alt={INFO_CONST.IMAGES.ROADTRIP.ALT}
            className="h-full w-full object-cover"
          />
        </FadeIn>

        <FadeIn
          className="overflow-hidden rounded-lg border border-olive-950/5 shadow-sm dark:border-olive-50/5"
          inView
          delay={0.3}
        >
          <Image
            src={INFO_CONST.IMAGES.ME.SRC}
            alt={INFO_CONST.IMAGES.ME.ALT}
            className="h-full w-full object-cover"
          />
        </FadeIn>

        <FadeIn
          className="col-span-2 overflow-hidden rounded-lg border border-olive-950/5 shadow-sm dark:border-olive-50/5"
          inView
          delay={0.3}
        >
          <Image
            src={INFO_CONST.IMAGES.BASEBALL.SRC}
            alt={INFO_CONST.IMAGES.BASEBALL.ALT}
            className="h-full w-full object-cover"
          />
        </FadeIn>

        <FadeIn
          className="col-span-3 overflow-hidden rounded-lg border border-olive-950/5 shadow-sm dark:border-olive-50/5"
          inView
          delay={0.4}
        >
          <Image
            src={INFO_CONST.IMAGES.GABY.SRC}
            alt={INFO_CONST.IMAGES.GABY.ALT}
            className="h-full w-full object-cover"
          />
        </FadeIn>
      </div>
    </>
  );
}
