import { INTERACTIVE_LEARNING_COPY } from "./interactive-learning-copy";
import { PANEL_TITLE_CLASSES } from "./learning-loop-classes";

export function ReferenceMap() {
  const copy = INTERACTIVE_LEARNING_COPY.visualize;

  return (
    <div>
      <h3 className={PANEL_TITLE_CLASSES}>{copy.label}</h3>
      <div className="my-6 grid grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1.25fr)] items-center text-[0.6875rem]/[1.8] [font-family:var(--mono-font)]" translate="no">
        <div className="grid gap-5">
          {[copy.original, copy.alias].map((name) => (
            <div key={name} className="rounded-lg border border-(--line) bg-(--surface) px-1 py-2.5 text-center">
              {name}
            </div>
          ))}
        </div>
        <svg aria-hidden="true" className="h-26 w-full text-(--accent-text)" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 20H20Q45 20 45 50H95M0 80H20Q45 80 45 50M87 44L95 50L87 56" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="rounded-lg border border-(--accent-line) bg-(--accent-tint) px-1 py-5 text-center text-(--accent-text)">
          {copy.object}
        </div>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-(--muted)">{copy.note}</p>
    </div>
  );
}