import { CardProps } from "@/app/components/Card/types";
import afleuries from "@/public/images/web/afleuries.png";
import jakhaus from "@/public/images/web/jakhaus.png";

export const WEB_CONST = {
  PROJECTS: [
    {
      image: afleuries,
      title: "afleuries.com",
      description: "stylized modern marketing page for a live portrait artist",
      href: "https://afleuries.com",
    },
    {
      image: jakhaus,
      title: "jakhaus.ca",
      description: "homepage and a sleek CMS for a media agency",
      href: "https://jakhaus.ca"
    },
  ]  as CardProps[]
}