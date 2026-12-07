import { Check, FileCode2 } from "lucide-react";
import { AI_ERA_COPY } from "./ai-era-copy";

const RESULT_ROW = "flex items-baseline gap-1.5";
const RESULT_TERM = "text-[0.6875rem]/[1.6] text-(--muted)";
const RESULT_VALUE = "text-xs/[1.4] font-medium tabular-nums [font-family:var(--mono-font)]";

export function AiReviewExample() {
  const copy = AI_ERA_COPY;

  return (
    <figure className="relative min-w-0 rounded-(--panel-radius) bg-(--surface-2) p-(--visual-padding)">
      <figcaption className="mb-5 text-[0.6875rem] text-(--muted)">{copy.exampleLabel}</figcaption>
      <div className="ml-3 overflow-hidden rounded-(--radius-small) border border-(--line) bg-(--surface)">
        <div className="p-4.5">
          <span className="text-[0.6875rem] text-(--muted)">{copy.taskLabel}</span>
          <p className="mt-2 text-[0.8125rem]/[1.7] font-medium">{copy.task}</p>
        </div>
        <div className="bg-(--code-bg) text-(--code-text)">
          <div className="flex items-center gap-2 border-b border-(--code-line) px-3.5 py-3 text-[0.6875rem]/[1.5] font-normal text-(--code-muted) [font-family:var(--mono-font)]">
            <FileCode2 size={15} aria-hidden="true" />
            <span translate="no">{copy.filename}</span>
            <span className="ml-auto">{copy.reviewLabel}</span>
          </div>
          <pre
            tabIndex={0}
            aria-label={copy.filename}
            translate="no"
            className="overflow-x-auto px-3.5 py-4.5 text-[0.6875rem]/[2] font-normal [font-family:var(--mono-font)]"
          >
            <code>
              <span className="block text-(--code-muted)">
                <span aria-hidden="true">− </span><del>{copy.codePrefix}{copy.incorrectOperator}{copy.codeSuffix}</del>
              </span>
              <span className="block">
                <span aria-hidden="true" className="text-(--code-muted)">+ </span>
                {copy.codePrefix}
                <ins className="rounded-sm bg-(--accent) px-1 py-0.5 font-medium text-(--code-bg) no-underline">{copy.correctOperator}</ins>
                {copy.codeSuffix}
              </span>
            </code>
          </pre>
        </div>
        <div className="flex items-start gap-2.5 px-4.5 pt-4 pb-9">
          <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-(--radius-pill) bg-(--accent)" />
          <p className="text-xs/[1.7] text-(--muted)">{copy.review}</p>
        </div>
      </div>
      <div className="relative -mt-5 flex w-fit max-w-[calc(100%-0.75rem)] items-start gap-3 rounded-(--radius-small) border border-(--line) bg-(--surface) p-4 shadow-(--soft-shadow)">
        <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-(--accent-line) bg-(--accent-tint) text-(--accent-text)" aria-hidden="true">
          <Check size={16} />
        </span>
        <div>
          <span className="text-[0.75rem] font-medium">{copy.verifyLabel}</span>
          <p className="mt-2 text-[0.625rem]/[1.7] font-normal text-(--muted) [font-family:var(--mono-font)]" translate="no">{copy.testInput}</p>
          <dl className="mt-1.5 flex flex-wrap gap-x-4 gap-y-2">
            <div className={RESULT_ROW}>
              <dt className={RESULT_TERM}>{copy.expectedLabel}</dt>
              <dd className={RESULT_VALUE}>{copy.expected}</dd>
            </div>
            <div className={RESULT_ROW}>
              <dt className={RESULT_TERM}>{copy.actualLabel}</dt>
              <dd className={`${RESULT_VALUE} text-(--accent-text)`}>{copy.result}</dd>
            </div>
          </dl>
        </div>
      </div>
      <p className="mt-5 text-[0.6875rem]/[1.7] text-(--muted)">{copy.conclusion}</p>
    </figure>
  );
}