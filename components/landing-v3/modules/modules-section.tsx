import { MODULES_ID } from "../shared/landing-copy";
import { ModuleCard } from "./module-card";
import { LEARNING_MODULES, MODULES_COPY } from "./modules";

export function ModulesSection() {
  return (
    <section
      id={MODULES_ID}
      aria-labelledby="modules-heading"
      className="mx-auto w-full max-w-[calc(var(--editorial-width,66rem)+2*var(--gutter))] scroll-mt-8 px-(--gutter) pt-[calc(var(--section-space)/2)] pb-(--section-space)"
    >
      <div className="mx-auto max-w-[38rem] text-center">
        <h2 id="modules-heading" className="text-[length:var(--editorial-title,2.5rem)] leading-[1.12] font-medium tracking-[-0.025em] text-balance [font-family:var(--heading-font)]">
          {MODULES_COPY.heading}
        </h2>
        <p className="mt-4 text-base/[1.65] text-pretty text-(--muted)">
          {MODULES_COPY.description}
        </p>
      </div>
      <div className="mt-10 grid gap-8 rounded-[var(--panel-radius,1rem)] bg-(--surface-2) px-5 py-7 min-[900px]:grid-cols-2 min-[900px]:gap-[var(--feature-gap,4rem)] min-[900px]:p-10">
        {LEARNING_MODULES.map((module) => <ModuleCard key={module.number} module={module} />)}
      </div>
    </section>
  );
}
