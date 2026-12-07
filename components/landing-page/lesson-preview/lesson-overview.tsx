import { LessonExperiment } from "./lesson-experiment";
import { LESSON_TITLE } from "./lesson-preview-classes";
import { LESSON_PREVIEW_COPY } from "./lesson-preview-copy";

export function LessonOverview() {
  const copy = LESSON_PREVIEW_COPY;
  return (
    <div className="grid items-start gap-6 min-[900px]:grid-cols-[1fr_1.15fr]">
      <div>
        <h3 className={LESSON_TITLE}>{copy.title}</h3>
        <p className="mt-4 text-sm leading-relaxed text-(--muted)">{copy.explanation}</p>
        <p className="mt-3 font-medium">{copy.experiment.question}</p>
      </div>
      <LessonExperiment />
    </div>
  );
}
