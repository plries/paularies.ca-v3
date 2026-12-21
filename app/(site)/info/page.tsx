import Image from "next/image";
import { INFO_CONST } from "./const";

export { metadata } from "./metadata";

export default function InfoPage() {
  return (
    <>
      <h1 className="sr-only">{INFO_CONST.TITLE}</h1>

      <p className="whitespace-pre-line">{INFO_CONST.DESCRIPTION}</p>

      <div className="grid grid-cols-3 gap-2">
        <Image
          src={INFO_CONST.IMAGES.FAM.SRC}
          alt={INFO_CONST.IMAGES.FAM.ALT}
          className="col-span-2 h-full w-full rounded-lg border border-olive-950/5 object-cover shadow-sm dark:border-olive-50/5"
        />

        <Image
          src={INFO_CONST.IMAGES.ROADTRIP.SRC}
          alt={INFO_CONST.IMAGES.ROADTRIP.ALT}
          className="h-full w-full rounded-lg border border-olive-950/5 object-cover shadow-sm dark:border-olive-50/5"
        />

        <Image
          src={INFO_CONST.IMAGES.ME.SRC}
          alt={INFO_CONST.IMAGES.ME.ALT}
          className="h-full w-full rounded-lg border border-olive-950/5 object-cover shadow-sm dark:border-olive-50/5"
        />

        <Image
          src={INFO_CONST.IMAGES.BASEBALL.SRC}
          alt={INFO_CONST.IMAGES.BASEBALL.ALT}
          className="col-span-2 h-full w-full rounded-lg border border-olive-950/5 object-cover shadow-sm dark:border-olive-50/5"
        />

        <Image
          src={INFO_CONST.IMAGES.GABY.SRC}
          alt={INFO_CONST.IMAGES.GABY.ALT}
          className="col-span-3 h-full w-full rounded-lg border border-olive-950/5 object-cover shadow-sm dark:border-olive-50/5"
        />
      </div>
    </>
  );
}
