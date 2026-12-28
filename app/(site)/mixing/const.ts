import { CardProps } from "@/app/components/Card/types";
import traprave from "@/public/images/mixing/traprave.jpg";
import septmix from "@/public/images/mixing/septmix.jpg";
import vol1 from "@/public/images/mixing/vol1.jpg";
import vol0 from "@/public/images/mixing/vol0.jpg";

export const MIXING_CONST = {
  TITLE: "mixing",

  PROJECTS: [
    {
      image: traprave,
      title: "nightshfft: traprave",
      description: "12/11/2026",
      href: "https://on.soundcloud.com/eB5OE21RjgvT0cpv1p",
    },
    {
      image: septmix,
      title: "september mix",
      description: "09/04/2026",
      href: "https://www.youtube.com/watch?v=kgtefatwMHo",
    },
    {
      image: vol1,
      title: "shake the room: vol. 1",
      description: "10/03/2026",
      href: "https://www.youtube.com/watch?v=p_lrpAygylo",
    },
    {
      image: vol0,
      title: "shake the room: listening party",
      description: "06/27/2026",
      href: "https://www.youtube.com/watch?v=-87-YN_FTus",
    },
  ] as CardProps[]
};