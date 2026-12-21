import Image from "next/image";
import { HOME_CONST } from "./const";

export default function HomePage() {
  return (
    <>
      <div className="grid grid-cols-3 gap-2">
        <Image
          src={HOME_CONST.IMAGES.TOFINO.SRC}
          alt={HOME_CONST.IMAGES.TOFINO.ALT}
          className="h-full w-full rounded-lg border border-olive-950/5 object-cover shadow-sm dark:border-olive-50/5"
        />

        <Image
          src={HOME_CONST.IMAGES.SHIBUYA.SRC}
          alt={HOME_CONST.IMAGES.SHIBUYA.ALT}
          className="col-span-2 h-full w-full rounded-lg border border-olive-950/5 object-cover shadow-sm dark:border-olive-50/5"
        />
      </div>

      <p className="whitespace-pre-line">{HOME_CONST.DESCRIPTION}</p>
    </>
  );
}
