import {
  BoundingBoxIcon,
  CodeIcon,
  HeadphonesIcon,
  UserIcon,
} from "@phosphor-icons/react";

export const NAV_CONST = {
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
    web: <CodeIcon size={16} />,
    design: <BoundingBoxIcon size={16} />,
    mixing: <HeadphonesIcon size={16} />,
    info: <UserIcon size={16} />,
  },
};
