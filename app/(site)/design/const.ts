import { CardProps } from "@/app/components/Card/types";
import mc from "@/public/images/design/mc.jpg";
import pajama from "@/public/images/design/pajama.jpg";
import tiles from "@/public/images/design/tiles.jpg";
import night from "@/public/images/design/night.jpg";
import island from "@/public/images/design/island.jpg";
import milkfish from "@/public/images/design/milkfish.jpg";

export const DESIGN_CONST = {
  TITLE: "design",

  PROJECTS: [
    {
      image: mc,
      title: "mc"
    },
    {
      image: pajama,
      title: "pajama"
    },
    {
      image: tiles,
      title: "tiles"
    },
    {
      image: night,
      title: "night"
    },
    {
      image: island,
      title: "island"
    },
    {
      image: milkfish,
      title: "milkfish"
    },
  ] as CardProps[]
}