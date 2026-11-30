"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { INTERACTIVE_LEARNING_COPY } from "./interactive-learning-copy";
import { EXPERIMENT_BUTTON_CLASSES, PANEL_TITLE_CLASSES } from "./learning-loop-classes";

export function ReferenceExperiment() {
  const [count, setCount] = useState(0);
  const copy = INTERACTIVE_LEARNING_COPY.experiment;

  return (
    <div>
      <h3 className={PANEL_TITLE_CLASSES}>{copy.label}</h3>
      <pre
        tabIndex={0}
        aria-label={copy.label}
        translate="no"
        className="mt-4 overflow-x-auto rounded-(--radius-small) bg-(--code-bg) p-3.5 text-[0.6875rem]/[1.8] text-(--code-text) [font-family:var(--mono-font)]"
      ><code>{copy.code}</code></pre>
      <div
        aria-live="polite"
        aria-atomic="true"
        translate="no"
        className="mt-4 grid grid-cols-2 gap-2 tabular-nums [font-family:var(--mono-font)] [&>p]:min-w-0 [&>p]:border-b [&>p]:border-(--line) [&>p]:pb-2.5 [&>p>span]:block [&>p>span:first-child]:text-[0.625rem] [&>p>span:first-child]:wrap-anywhere [&>p>span:first-child]:text-(--muted) [&>p>span:last-child]:mt-1.5 [&>p>span:last-child]:text-xl/[1.5]"
      >
        <p><span>{copy.original}</span><span>{count}</span></p>
        <p><span>{copy.copy}</span><span>0</span></p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className={`${EXPERIMENT_BUTTON_CLASSES} border-(--button-bg) bg-(--button-bg) text-(--button-text)`}
          onClick={() => setCount((value) => value + 1)}
        >
          {copy.update}
        </button>
        <button type="button" className={`${EXPERIMENT_BUTTON_CLASSES} border-(--line) bg-(--surface)`} onClick={() => setCount(0)}>
          <RotateCcw size={14} aria-hidden="true" />{copy.reset}
        </button>
      </div>
      <p className="mt-3.5 text-xs/[1.7] text-(--muted)">{copy.note}</p>
    </div>
  );
}