import { DESIGN_CONST } from "./const";
import { Card } from "@/app/components/Card";

export { metadata } from "./metadata";

export default function DesignPage() {
  return (
    <>
      <h1 className="sr-only">{DESIGN_CONST.TITLE}</h1>

      <div className="group flex flex-row gap-4">
        <ul className="group flex flex-col gap-4">
          {DESIGN_CONST.PROJECTS.filter((_, index) => index % 2 === 0).map(
            (project, index) => (
              <Card key={index} {...project} delay={(index + 1) * 0.1} />
            ),
          )}
        </ul>
        <ul className="group flex flex-col gap-4">
          {DESIGN_CONST.PROJECTS.filter((_, index) => index % 2 === 1).map(
            (project, index) => (
              <Card key={index} {...project} delay={(index + 1) * 0.1} />
            ),
          )}
        </ul>
      </div>
    </>
  );
}
