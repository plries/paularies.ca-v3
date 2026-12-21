import Image from "next/image";
import { HOME_CONST } from "./const";

export { metadata } from "./metadata";

export default function HomePage() {
  return (
    <>
      <h1 className="sr-only">{HOME_CONST.TITLE}</h1>

      <div className="grid grid-cols-3 gap-2">
        <Image
          src={HOME_CONST.IMAGES.TOFINO.SRC}
          alt={HOME_CONST.IMAGES.TOFINO.ALT}
          loading="lazy"
          className="h-full w-full rounded-lg border border-olive-950/5 object-cover shadow-sm dark:border-olive-50/5"
        />

        <Image
          src={HOME_CONST.IMAGES.SHIBUYA.SRC}
          alt={HOME_CONST.IMAGES.SHIBUYA.ALT}
          loading="lazy"
          className="col-span-2 h-full w-full rounded-lg border border-olive-950/5 object-cover shadow-sm dark:border-olive-50/5"
        />
      </div>

      <div className="relative">
        <p className="absolute top-0 left-0 whitespace-pre-line">
          {HOME_CONST.DESCRIPTION}
        </p>

        <div className="aspect-video w-full rounded-lg bg-[url('/images/ascii/light.jpg')] bg-cover bg-bottom opacity-50 mix-blend-darken dark:bg-[url('/images/ascii/dark.jpg')] dark:mix-blend-lighten" />
      </div>
    </>
  );
}
