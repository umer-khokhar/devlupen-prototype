import { ArrowUpRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import { EditorialLabel } from "../shared/editorial-label";
import { LANDING_COPY, MODULES_HREF } from "../shared/landing-copy";
import { FinalCtaArtwork } from "./final-cta-artwork";
import { FINAL_CTA_COPY } from "./final-cta-copy";

export function FinalCtaSection() {
  return (
    <section
      id="start-learning"
      aria-labelledby="final-cta-heading"
      className="scroll-mt-8 bg-(--surface-2)"
    >
      <div className="mx-auto grid w-full max-w-(--content-width) items-center gap-8 px-(--gutter) pt-14 pb-8 min-[900px]:min-h-128 min-[900px]:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] min-[900px]:py-16">
        <div className="min-w-0">
          <EditorialLabel label={FINAL_CTA_COPY.label} />
          <h2 id="final-cta-heading" className="max-w-[16ch] text-[clamp(2.5rem,4.2vw,3.75rem)] leading-[1.08] font-medium tracking-[-0.04em] text-balance [font-family:var(--heading-font)]">
            <span className="block">{FINAL_CTA_COPY.headingLead}</span>{" "}
            <span className="block text-(--muted)">{FINAL_CTA_COPY.headingEnd}</span>
          </h2>
          <p className="mt-6 max-w-[38ch] text-base/7 text-pretty text-(--muted)">
            {FINAL_CTA_COPY.description}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={LANDING_COPY.startLearningHref}
              prefetch={false}
              className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-3 rounded-(--radius-pill) border border-(--button-bg) bg-(--button-bg) px-4.5 py-3 text-[0.8125rem] leading-normal font-medium text-(--button-text) hover:border-(--accent-text) hover:bg-(--surface) hover:text-(--text)"
            >
              {FINAL_CTA_COPY.startAction}
              <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
            </Link>
            <Link
              href={MODULES_HREF}
              className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-3 rounded-(--radius-pill) border border-(--line) bg-(--surface-2) px-4.5 py-3 text-[0.8125rem] leading-normal font-medium text-(--text) hover:border-(--muted) hover:bg-(--surface)"
            >
              {FINAL_CTA_COPY.modulesAction}
              <ArrowUpRight size={15} aria-hidden="true" className="shrink-0" />
            </Link>
          </div>
        </div>
        <FinalCtaArtwork />
      </div>
    </section>
  );
}
