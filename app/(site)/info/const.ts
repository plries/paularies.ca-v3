import { TimelineProps } from "@/app/components/Timeline/types";
import baseball from "@/public/images/baseball.jpg";
import fam from "@/public/images/fam.jpg";
import me from "@/public/images/me.jpg";
import roadtrip from "@/public/images/roadtrip.jpg";
import gaby from "@/public/images/gaby.jpg";

export const INFO_CONST = {
  TITLE: "info",

  DESCRIPTION: "im a design engineer who likes to make things look nice \n+ music enthusiast who probably has a concert booked within the next month \ni can also bust a move or two",

  
  EXPERIENCE: [
    {
      title: "software developer / quality assurance",
      companies: [
        {
          name: "Simuhealth",
          href: "https://simu.health"
        }
      ],
      time: {
        start: "05/2025",
        end: "current"
      }
    },
    {
      title: "freelance",
      time: {
        start: "02/2025",
        end: "12/2026"
      }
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
      time: {
        start: "01/2025",
        end: "03/2025"
      }
    }
  ] as TimelineProps[],

  IMAGES: {
    ROADTRIP: {
      SRC: roadtrip,
      ALT: "road trip",
    },
    FAM: {
      SRC: fam,
      ALT: "paul with family",
    },
    ME: {
      SRC: me,
      ALT: "paul",
    },
    BASEBALL: {
      SRC: baseball,
      ALT: "baseball art",
    },
    GABY: {
      SRC: gaby,
      ALT: "paul and gaby",
    }
  },
}