import { Card, Timeline } from "@/app/components";
import { WEB_CONST } from "./const";

export { metadata } from "./metadata";

export default function WebPage() {
  return (
    <>
      <h1 className="sr-only">{WEB_CONST.TITLE}</h1>

      <ol className="flex flex-col gap-2 md:gap-0">
        {WEB_CONST.EXPERIENCE.map((experience, index) => (
          <Timeline key={index} {...experience} />
        ))}
      </ol>

      <ul className="group flex flex-col gap-4">
        {WEB_CONST.PROJECTS.map((project, index) => (
          <Card key={index} {...project} delay={(index + 1) * 0.1} />
        ))}
      </ul>
    </>
  );
}
