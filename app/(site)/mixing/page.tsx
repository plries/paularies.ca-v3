import { Card } from "@/app/components/Card";
import { MIXING_CONST } from "./const";

export { metadata } from "./metadata";

export default function MixingPage() {
  return (
    <>
      <h1 className="sr-only">{MIXING_CONST.TITLE}</h1>

      <div className="group grid grid-cols-2 gap-x-5 gap-y-10">
        {MIXING_CONST.PROJECTS.map((project, index) => (
          <Card key={index} {...project} delay={(index + 1) * 0.1} />
        ))}
      </div>
    </>
  );
}
