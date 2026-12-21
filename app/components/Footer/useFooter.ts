import { usePathname } from "next/navigation";

export const useFooter = () => {
  const pathname = usePathname();
  const section = pathname.split("/")[1];

  return {
    section,
  };
};
