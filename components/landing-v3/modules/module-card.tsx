import { ModuleTopicRow } from "./module-topic-row";
import { MODULES_COPY } from "./modules";
import type { ModuleCardProps } from "./modules.types";

export function ModuleCard({ module }: ModuleCardProps) {
  const headingId = `module-${module.number}-heading`;

  return (
    <article
      aria-labelledby={headingId}
      className="min-w-0 max-[900px]:not-first:border-t max-[900px]:not-first:border-(--line) max-[900px]:not-first:pt-8 min-[900px]:not-first:relative min-[900px]:not-first:before:absolute min-[900px]:not-first:before:inset-y-0 min-[900px]:not-first:before:left-[calc(var(--feature-gap,4rem)/-2)] min-[900px]:not-first:before:border-l min-[900px]:not-first:before:border-(--line)"
    >
      <header className="min-[900px]:min-h-36" data-module-header>
        <span className="text-xs/[1.6] font-normal tracking-[0.08em] text-(--muted) uppercase [font-family:var(--mono-font)]">
          {MODULES_COPY.moduleLabel} {module.number}
        </span>
        <h3 id={headingId} className="mt-3 text-2xl/[1.25] font-medium tracking-[-0.025em] text-balance [font-family:var(--heading-font)]">{module.title}</h3>
        <p className="mt-3 max-w-[44ch] text-sm/[1.65] text-(--muted)">{module.description}</p>
      </header>
      <ol role="list" className="mt-6 grid list-none gap-1 p-0">
        {module.topics.map((topic, index) => (
          <ModuleTopicRow key={topic.title} topic={topic} number={index + 1} />
        ))}
      </ol>
    </article>
  );
}
