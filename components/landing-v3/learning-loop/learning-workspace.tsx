"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { TerminalFrame } from "../shared/terminal-frame";
import { INTERACTIVE_LEARNING_COPY, LEARNING_EXPERIENCES } from "./interactive-learning-copy";
import type { LearningWorkspaceProps } from "./interactive-learning.types";
import { VISUAL_STAGE_CLASSES } from "./learning-loop-classes";

export function LearningWorkspace({ introduction, panels }: LearningWorkspaceProps) {
  const [selected, setSelected] = useState(1);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const copy = INTERACTIVE_LEARNING_COPY;

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % LEARNING_EXPERIENCES.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index + LEARNING_EXPERIENCES.length - 1) % LEARNING_EXPERIENCES.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = LEARNING_EXPERIENCES.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className="grid items-center gap-(--feature-gap) min-[900px]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
      <div>
        {introduction}
        <div
          role="tablist"
          aria-label={copy.modesLabel}
          className="mt-6 grid grid-cols-4 gap-0.5 border-b border-(--line) min-[900px]:flex min-[900px]:flex-wrap min-[900px]:gap-x-4"
        >
          {LEARNING_EXPERIENCES.map((experience, index) => (
            <button
              key={experience.kind}
              ref={(element) => { buttons.current[index] = element; }}
              type="button"
              role="tab"
              id={`learning-mode-${experience.kind}`}
              aria-selected={selected === index}
              aria-controls={`learning-panel-${experience.kind}`}
              tabIndex={selected === index ? 0 : -1}
              onClick={() => setSelected(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className="group/tab inline-flex min-h-(--control-size) cursor-pointer touch-manipulation items-center justify-center gap-1.5 border-b border-transparent bg-(--bg) py-2.5 text-xs/[1.5] text-(--muted) hover:text-(--text) aria-selected:border-(--accent-text) aria-selected:text-(--text) min-[900px]:text-[0.8125rem]"
            >
              <span
                className="hidden size-1 rounded-(--radius-pill) bg-(--muted) group-aria-selected/tab:bg-(--accent) min-[900px]:block"
                aria-hidden="true"
              />
              {experience.title}
            </button>
          ))}
        </div>
        <p className="mt-3.5 text-sm/[1.65] text-(--muted)">{LEARNING_EXPERIENCES[selected].description}</p>
        <p className="mt-6 max-w-[48ch] text-xs/[1.75] text-(--muted)">{copy.note}</p>
      </div>
      <div className={VISUAL_STAGE_CLASSES}>
        <div className="mb-5 flex flex-wrap justify-between gap-2 text-[0.6875rem]/[1.6] text-(--muted)">
          <span>{copy.exampleLabel}</span>
          <span>{copy.status}</span>
        </div>
        <TerminalFrame variant="compact" title={<span>{copy.topic}</span>}>
          {LEARNING_EXPERIENCES.map((experience, index) => (
            <div
              key={experience.kind}
              role="tabpanel"
              id={`learning-panel-${experience.kind}`}
              aria-labelledby={`learning-mode-${experience.kind}`}
              tabIndex={0}
              hidden={selected !== index}
              // Keep the focus outline inside the compact frame's clipped border.
              className="min-w-0 scroll-mt-8 focus-visible:-outline-offset-4 [&[hidden]]:hidden"
            >
              {panels[index]}
            </div>
          ))}
        </TerminalFrame>
        <p className="mt-4.5 text-center text-xs/[1.5] text-(--muted)">{copy.visualCaption}</p>
      </div>
    </div>
  );
}