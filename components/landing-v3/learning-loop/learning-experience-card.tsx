import { FileCode2, Plus } from "lucide-react";
import { INTERACTIVE_LEARNING_COPY } from "./interactive-learning-copy";
import type { LearningExperienceCardProps } from "./interactive-learning.types";
import { PANEL_TITLE_CLASSES } from "./learning-loop-classes";
import { ReferenceExperiment } from "./reference-experiment";
import { ReferenceMap } from "./reference-map";

export function LearningExperienceCard({ experience }: LearningExperienceCardProps) {
  const copy = INTERACTIVE_LEARNING_COPY;

  return (
    <div className="min-h-64 p-5 min-[900px]:min-h-68 min-[900px]:p-6">
      {experience.kind === "learn" && (
        <>
          <h3 className={PANEL_TITLE_CLASSES}>{copy.learn.label}</h3>
          <p className="mt-3.5 text-sm/[1.7] text-(--muted)">{copy.learn.body}</p>
          <div className="mt-5 overflow-hidden rounded-(--radius-small) bg-(--code-bg) text-(--code-text)">
            <p className="flex items-center gap-2 border-b border-(--code-line) px-3.5 py-3 text-[0.6875rem]/[1.5] text-(--code-muted) [font-family:var(--mono-font)]">
              <FileCode2 size={15} aria-hidden="true" />{copy.file}
            </p>
            <pre
              tabIndex={0}
              aria-label={copy.file}
              translate="no"
              className="overflow-x-auto p-3.5 text-[0.6875rem]/[1.9] [font-family:var(--mono-font)] focus-visible:-outline-offset-4"
            ><code>{copy.learn.code}</code></pre>
          </div>
        </>
      )}
      {experience.kind === "visualize" && <ReferenceMap />}
      {experience.kind === "experiment" && <ReferenceExperiment />}
      {experience.kind === "understand" && (
        <div>
          <h3 className={PANEL_TITLE_CLASSES}>{copy.understand.label}</h3>
          <p className="mt-4 text-base/[1.6] font-medium [font-family:var(--heading-font)]">{copy.understand.question}</p>
          <p className="mt-3.5 text-sm/[1.7] text-(--muted)">{copy.questionNote}</p>
          <details className="group/answer mt-5 border-t border-(--line)">
            <summary className="flex min-h-(--control-size) cursor-pointer list-none touch-manipulation items-center justify-between gap-4 py-3 text-[0.8125rem] font-medium [&::-webkit-details-marker]:hidden">
              {copy.revealAnswer}<Plus size={16} aria-hidden="true" className="group-open/answer:rotate-45" />
            </summary>
            <p className="pb-4 text-sm/[1.7] text-(--muted)">{copy.understand.answer}</p>
          </details>
        </div>
      )}
    </div>
  );
}