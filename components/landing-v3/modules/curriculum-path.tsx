import { ArrowRight } from "lucide-react";
import { LEARNING_MODULES } from "./modules";

export function CurriculumPath() {
  return (
    <ol className="curriculum-path" role="list">
      {LEARNING_MODULES.map((module, index) => (
        <li className="curriculum-path-step" key={module.number}>
          {index > 0 && <ArrowRight className="curriculum-path-arrow" size={16} aria-hidden="true" />}
          <span className="curriculum-path-number">{module.number}</span>
          <span>{module.pathLabel}</span>
        </li>
      ))}
    </ol>
  );
}