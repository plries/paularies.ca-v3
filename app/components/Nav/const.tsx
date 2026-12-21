import {
  BoundingBoxIcon,
  CodeIcon,
  HeadphonesIcon,
  UserIcon,
} from "@phosphor-icons/react";

export const NAV_CONST = {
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
    web: <CodeIcon size={16} aria-hidden="true" />,
    design: <BoundingBoxIcon size={16} aria-hidden="true" />,
    mixing: <HeadphonesIcon size={16} aria-hidden="true" />,
    info: <UserIcon size={16} aria-hidden="true" />,
  },
};
