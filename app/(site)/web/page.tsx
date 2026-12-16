import { Card, Timeline } from "@/app/components";
import { WEB_CONST } from "./const";

export default function WebPage() {
  return (
    <>
      <div className="flex flex-col gap-4 rounded-lg border border-olive-950/5 p-4 shadow-sm dark:border-olive-50/5">
        {WEB_CONST.EXPERIENCE.map((experience, index) => (
          <Timeline key={index} {...experience} />
        ))}
      </div>

      <div className="group flex flex-col gap-10">
        {WEB_CONST.PROJECTS.map((project, index) => (
          <Card key={index} {...project} />
        ))}
      </div>
    </>
  );
}
