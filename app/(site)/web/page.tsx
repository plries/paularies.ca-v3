import { Card } from "@/app/components";
import { WEB_CONST } from "./const";

export default function WebPage() {
  return (
    <div className="group flex flex-col gap-10">
      {WEB_CONST.PROJECTS.map((project, index) => (
        <Card key={index} {...project} />
      ))}
    </div>
  );
}
