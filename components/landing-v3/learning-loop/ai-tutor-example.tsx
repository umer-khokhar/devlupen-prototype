import { ArrowDownRight, MessageCircle } from "lucide-react";
import { AI_TUTOR_COPY } from "./ai-tutor-copy";
import { TUTOR_MESSAGE_CLASSES, VISUAL_STAGE_CLASSES } from "./learning-loop-classes";

export function AiTutorExample() {
  const copy = AI_TUTOR_COPY;

  return (
    <figure className={`${VISUAL_STAGE_CLASSES} min-[900px]:col-start-1 min-[900px]:row-start-1`}>
      <figcaption className="mb-5 text-[0.6875rem] text-(--muted)">{copy.exampleLabel}</figcaption>
      <div className="relative">
        <div className={TUTOR_MESSAGE_CLASSES}>
          <span className="flex items-center gap-2 text-[0.6875rem] text-(--muted)">
            <MessageCircle size={14} aria-hidden="true" className="text-(--accent-text)" />{copy.topic}
          </span>
          <p className="mt-3 text-[0.8125rem]/[1.7]">{copy.question}</p>
        </div>
        <div className={`${TUTOR_MESSAGE_CLASSES} relative mt-3 ml-4`}>
          <span className="block text-[0.6875rem] text-(--muted)">{copy.learnerLabel}</span>
          <p className="mt-2 text-[0.8125rem]/[1.7]">
            {copy.learnerOpening}<mark className="bg-(--accent-tint) text-(--accent-text) underline decoration-(--accent-line) underline-offset-4">{copy.misconception}</mark>
          </p>
        </div>
        <p className="my-2.5 ml-8 flex items-center gap-1.5 text-[0.6875rem] text-(--accent-text)">
          <ArrowDownRight size={16} aria-hidden="true" />{copy.misconceptionLabel}
        </p>
        <div className={`${TUTOR_MESSAGE_CLASSES} border-l-2 border-l-(--accent) shadow-(--soft-shadow)`}>
          <span className="block text-[0.6875rem] text-(--accent-text)">{copy.tutorLabel}</span>
          <h3 className="mt-2 text-sm/[1.5] font-medium">{copy.feedbackTitle}</h3>
          <p className="mt-2 text-[0.8125rem]/[1.7] text-(--muted)">{copy.feedback}</p>
        </div>
      </div>
      <p className="mt-5 text-[0.6875rem]/[1.7] text-(--muted)">{copy.note}</p>
    </figure>
  );
}