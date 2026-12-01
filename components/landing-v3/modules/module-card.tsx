import Link from "next/link";
import type { ModuleCardProps } from "./modules.types";

export function ModuleCard({ module }: ModuleCardProps) {
  const firstLesson = module.topics.find(topic => topic.status === "live");
  return (
    <article className="grid gap-x-5 gap-y-2 border-b border-(--line) py-6 [grid-template-columns:auto_minmax(0,1fr)] min-[900px]:grid-cols-[auto_minmax(0,0.85fr)_minmax(0,1fr)] min-[900px]:items-baseline">
      <span aria-hidden="true" className="pt-1 text-sm font-medium text-(--accent-text) [font-family:var(--mono-font)]">{module.number}</span>
      <h3 className="text-[1.4rem] leading-tight font-medium tracking-tight [font-family:var(--heading-font)]">{module.title}</h3>
      <div className="col-start-2 min-[900px]:col-start-3">
        <p className="max-w-[54ch] leading-relaxed text-(--muted)">{module.description}</p>
        {firstLesson?.href && <Link href={firstLesson.href} className="mt-2 inline-flex min-h-11 items-center text-(--accent-text) underline underline-offset-4">{firstLesson.title}</Link>}
      </div>
    </article>
  );
}
