import { StaticImageData } from "next/image";

export type CardProps = {
  image?: StaticImageData;
  title?: string;
  description?: string;
  href?: string;
  type?: "image" | "video";
  delay?: number;
};