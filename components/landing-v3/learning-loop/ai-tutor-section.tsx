import { EditorialLabel } from "../shared/editorial-label";
import { AI_TUTOR_COPY } from "./ai-tutor-copy";
import { AiTutorExample } from "./ai-tutor-example";
import {
  EDITORIAL_DESCRIPTION_CLASSES,
  EDITORIAL_HEADING_CLASSES,
  EDITORIAL_SECTION_CLASSES,
} from "./learning-loop-classes";

export function AiTutorSection() {
  const copy = AI_TUTOR_COPY;

  return (
    <section id="ai-tutor" aria-labelledby="ai-tutor-heading" className={EDITORIAL_SECTION_CLASSES}>
      <div className="grid items-center gap-(--feature-gap) min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="min-[900px]:col-start-2 min-[900px]:row-start-1">
          <EditorialLabel label={copy.label} />
          <h2 id="ai-tutor-heading" className={`${EDITORIAL_HEADING_CLASSES} max-w-[19ch]`}>
            {copy.heading}
          </h2>
          <p className={EDITORIAL_DESCRIPTION_CLASSES}>{copy.description}</p>
          <dl className="mt-8 grid grid-cols-2 gap-6">
            {copy.features.map((feature) => (
              <div key={feature.title}>
                <dt className="flex items-center gap-2 text-sm/[1.5] font-medium before:size-1 before:rounded-(--radius-pill) before:bg-(--accent)">
                  {feature.title}
                </dt>
                <dd className="mt-1.5 text-[0.8125rem]/[1.7] text-(--muted)">{feature.body}</dd>
              </div>
            ))}
          </dl>
        </div>
        <AiTutorExample />
      </div>
    </section>
  );
}