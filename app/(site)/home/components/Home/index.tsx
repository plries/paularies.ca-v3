import Image from "next/image";
import { INDEX_CONST } from "../../const";

export const Home = () => {
  return (
    <div className="grid grid-cols-3 gap-2">
      <Image
        src={INDEX_CONST.IMAGES.TOFINO.SRC}
        alt={INDEX_CONST.IMAGES.TOFINO.ALT}
        className="h-full w-full overflow-hidden rounded-lg object-cover"
      />

      <Image
        src={INDEX_CONST.IMAGES.SHIBUYA.SRC}
        alt={INDEX_CONST.IMAGES.SHIBUYA.ALT}
        className="col-span-2 h-full w-full rounded-lg object-cover"
      />
    </div>
  );
};