import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LANDING_COPY } from "./landing-copy";

export function StartLearningLink() {
  return (
    <Link
      href={LANDING_COPY.startLearningHref}
      prefetch={false}
      className="inline-flex min-h-(--control-size) items-center justify-center gap-2 rounded-(--radius-pill) bg-(--button-bg) px-4 text-sm font-medium text-(--button-text) hover:underline hover:underline-offset-4"
    >
      {LANDING_COPY.startLearning}
      <ArrowRight size={15} aria-hidden="true" />
    </Link>
  );
}
