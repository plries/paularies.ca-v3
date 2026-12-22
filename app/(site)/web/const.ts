import { CardProps } from "@/app/components/Card/types";
import { TimelineProps } from "@/app/components/Timeline/types";
import afleuries from "@/public/images/web/afleuries.png";
import jakhaus from "@/public/images/web/jakhaus.png";
import nedphones from "@/public/images/web/nedphones.png";

export const WEB_CONST = {
  TITLE: "web",

  EXPERIENCE: [
    {
      title: "software developer / quality assurance",
      companies: [
        {
          name: "Simuhealth",
          href: "https://simu.health"
        }
      ],
      date: "apr 2025 - present"
    },
    {
      title: "freelance",
      date: "feb 2025 - dec 2026"
    },
    {
      title: "design intern",
      companies: [
        {
          name: "Convergence",
          href: "https://cctech.io"
        },
        {
          name: "Pixel Ramen",
          href: "http://pixelramen.io"
        }
      ],
      date: "jan 2025 - mar 2025"
    }
  ] as TimelineProps[],
  
  PROJECTS: [
    {
      image: afleuries,
      title: "afleuries",
      description: "stylized modern marketing page for a live portrait artist",
      href: "https://afleuries.com",
    },
    {
      image: jakhaus,
      title: "jakhaus",
      description: "homepage and a sleek CMS for a media agency",
      href: "https://jakhaus.ca"
    },
    {
      image: nedphones,
      title: "nedphones",
      description: "a personal lightweight site to showcase songs in rotation",
      href: "https://nedphones.vercel.app"
    }
  ] as CardProps[]
}