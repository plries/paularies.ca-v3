import {
  GithubLogoIcon,
  LinkedinLogoIcon,
  InstagramLogoIcon,
  SunIcon,
  MoonIcon,
} from "@phosphor-icons/react";

export const FOOTER_CONST = {
  SOCIALS: [
    {
      ICON: GithubLogoIcon,
      NAME: "github",
      URL: "https://github.com/plries",
    },
    {
      ICON: LinkedinLogoIcon,
      NAME: "linkedin",
      URL: "https://www.linkedin.com/in/paularies/",
    },
    {
      ICON: InstagramLogoIcon,
      NAME: "instagram",
      URL: "https://www.instagram.com/plries/",
    },
  ],

  BUTTONS: {
    THEME: {
      LIGHT: {
        LABEL: "light mode",
        ICON: <MoonIcon size={16} aria-hidden="true" />,
      },
      DARK: {
        LABEL: "dark mode",
        ICON: <SunIcon size={16} aria-hidden="true" />,
      },
    },
  },
};
