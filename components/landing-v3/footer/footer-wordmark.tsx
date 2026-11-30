import { LANDING_COPY } from "../shared/landing-copy";

export function FooterWordmark() {
  return (
    <div className="flex w-full items-baseline justify-center pt-4 text-[clamp(3.5rem,14.3vw,10.5rem)] leading-[1.05] font-semibold tracking-[-0.065em] select-none [font-family:var(--heading-font)] min-[900px]:pt-8 min-[900px]:text-[clamp(7rem,14.3vw,10.5rem)]" aria-hidden="true" translate="no">
      <span>{LANDING_COPY.brand}</span><span className="text-(--accent-text)">.</span>
    </div>
  );
}
