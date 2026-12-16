import { DESIGN_CONST } from "./const";
import { Card } from "@/app/components/Card";

export default function DesignPage() {
  return (
    <div className="group flex flex-row gap-4">
      <div className="group flex flex-col gap-4">
        {DESIGN_CONST.PROJECTS.filter((_, index) => index % 2 === 0).map(
          (project, index) => (
            <Card key={index} {...project} />
          ),
        )}
      </div>
      <div className="group flex flex-col gap-4">
        {DESIGN_CONST.PROJECTS.filter((_, index) => index % 2 === 1).map(
          (project, index) => (
            <Card key={index} {...project} />
          ),
        )}
      </div>
    </div>
  );
}
