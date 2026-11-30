import { EditorialLabel } from "../shared/editorial-label";
import { INTERACTIVE_LEARNING_COPY, LEARNING_EXPERIENCES } from "./interactive-learning-copy";
import { LearningExperienceCard } from "./learning-experience-card";
import {
  EDITORIAL_DESCRIPTION_CLASSES,
  EDITORIAL_HEADING_CLASSES,
  EDITORIAL_SECTION_CLASSES,
} from "./learning-loop-classes";
import { LearningWorkspace } from "./learning-workspace";

export function InteractiveLearningSection() {
  const copy = INTERACTIVE_LEARNING_COPY;

  return (
    <section id="learning-loop" aria-labelledby="interactive-learning-heading" className={EDITORIAL_SECTION_CLASSES}>
      <LearningWorkspace
        introduction={
          <>
            <EditorialLabel label={copy.label} />
            <h2 id="interactive-learning-heading" className={`${EDITORIAL_HEADING_CLASSES} max-w-[22ch]`}>
              {copy.heading}
            </h2>
            <p className={EDITORIAL_DESCRIPTION_CLASSES}>{copy.description}</p>
          </>
        }
        panels={LEARNING_EXPERIENCES.map((experience) => (
          <LearningExperienceCard key={experience.kind} experience={experience} />
        ))}
      />
    </section>
  );
}