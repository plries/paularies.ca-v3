import { FadeIn } from "../components";

export default function Template({ children }: { children: React.ReactNode }) {
  return <FadeIn className="flex flex-col gap-10">{children}</FadeIn>;
}
