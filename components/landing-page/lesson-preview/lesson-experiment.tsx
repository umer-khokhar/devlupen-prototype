"use client";

import { useState } from "react";
import { LESSON_PREVIEW_COPY } from "./lesson-preview-copy";

export function LessonExperiment() {
  const [count, setCount] = useState(1);
  const copy = LESSON_PREVIEW_COPY.experiment;
  return (
    <div className="min-w-0 rounded-(--radius-small) border border-(--line) bg-(--surface) p-4">
      <pre className="overflow-auto rounded-lg bg-(--code-bg) p-3 text-xs/6 text-(--code-text) [font-family:var(--mono-font)]" translate="no"><code>{copy.operation}</code></pre>
      <div aria-live="polite" aria-atomic="true">
        <dl className="my-4 grid grid-cols-2 gap-2 [font-family:var(--mono-font)]">
          {[[copy.original, count], [copy.copy, 1]].map(([key, value]) => (
            <div key={key}><dt className="text-xs text-(--muted)">{key}</dt><dd className="text-xl tabular-nums">{value}</dd></div>
          ))}
        </dl>
        {count > 1 && <p className="mb-3 text-sm leading-relaxed text-(--muted)">{copy.explanation}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="min-h-11 cursor-pointer rounded-full bg-(--button-bg) px-4 text-sm font-medium text-(--button-text) hover:underline" onClick={() => setCount(value => value + 1)}>{copy.update}</button>
        <button type="button" className="min-h-11 cursor-pointer rounded-full bg-(--surface) px-3 text-sm text-(--muted) hover:underline disabled:cursor-default disabled:no-underline" disabled={count === 1} onClick={() => setCount(1)}>{copy.reset}</button>
      </div>
    </div>
  );
}
