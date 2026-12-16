import { Card } from "@/app/components/Card";
import { MIXING_CONST } from "./const";

export default function MixingPage() {
  return (
    <div className="group flex flex-col gap-10">
      {MIXING_CONST.PROJECTS.map((project, index) => (
        <Card key={index} {...project} />
      ))}
    </div>
  );
}
