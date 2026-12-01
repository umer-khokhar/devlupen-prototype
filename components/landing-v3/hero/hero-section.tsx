import { ArrowDown } from "lucide-react";
import Link from "next/link";
import { EditorialLabel } from "../shared/editorial-label";
import { LANDING_COPY, MODULES_HREF } from "../shared/landing-copy";
import { StartLearningLink } from "../shared/start-learning-link";
import { HERO_COPY } from "./hero-copy";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto flex w-full max-w-(--content-width) flex-col items-center px-(--gutter) pt-16 pb-9 text-center min-[900px]:pt-24 min-[900px]:pb-10"
    >
      <EditorialLabel label={HERO_COPY.audience} />
      <h1
        id="hero-heading"
        className="text-[clamp(2.35rem,5.5vw,4.5rem)] leading-[1.05] font-semibold tracking-[-0.03em] [font-family:var(--heading-font)]"
      >
        <span className="block text-balance">{HERO_COPY.headline}</span>{" "}
        <span className="block text-balance text-(--accent-text)">{HERO_COPY.accentHeadline}</span>
      </h1>
      <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-pretty text-(--muted) min-[900px]:mt-6 min-[900px]:text-lg">
        {LANDING_COPY.description}
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-2.5 min-[900px]:mt-8">
        <StartLearningLink />
        <Link
          href={MODULES_HREF}
          className="inline-flex min-h-(--control-size) items-center justify-center gap-2 rounded-(--radius-pill) border border-(--line) px-4 text-sm font-medium text-(--text) hover:bg-(--surface-2)"
        >
          {HERO_COPY.modulesAction}
          <ArrowDown size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
