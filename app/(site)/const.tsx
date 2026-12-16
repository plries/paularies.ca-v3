import {
  BoundingBoxIcon,
  CodeIcon,
  HeadphonesIcon,
  UserIcon,
} from "@phosphor-icons/react";

export const SITE_CONST = {
  TITLE: "paul aries",

  LINKS: [
    {
      label: "web",
      url: "/web",
    },
    {
      label: "design",
      url: "/design",
    },
    {
      label: "mixing",
      url: "/mixing",
    },
    {
      label: "info",
      url: "/info",
    },
  ],

  ICONS: {
    web: <CodeIcon size={20} />,
    design: <BoundingBoxIcon size={20} />,
    mixing: <HeadphonesIcon size={20} />,
    info: <UserIcon size={20} />,
  },
};
