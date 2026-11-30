export const EDITORIAL_SECTION_CLASSES =
  "mx-auto w-full max-w-(--editorial-width) scroll-mt-8 px-(--gutter) pt-[calc(var(--section-space)/2)] pb-(--section-space)";

export const EDITORIAL_HEADING_CLASSES =
  "text-(length:--editorial-title) leading-[1.1] font-medium tracking-[-0.025em] text-balance [font-family:var(--heading-font)]";

export const EDITORIAL_DESCRIPTION_CLASSES =
  "mt-5 max-w-[43ch] text-base/7 text-pretty text-(--muted)";

export const VISUAL_STAGE_CLASSES =
  "min-w-0 rounded-(--panel-radius) bg-(--surface-2) p-(--visual-padding)";

export const PANEL_TITLE_CLASSES =
  "text-lg/[1.35] font-medium tracking-[-0.02em] [font-family:var(--heading-font)]";

export const EXPERIMENT_BUTTON_CLASSES =
  "inline-flex min-h-(--control-size) cursor-pointer touch-manipulation items-center justify-center gap-1.5 rounded-(--radius-pill) border px-3 text-xs/[1.5] font-medium hover:border-(--accent-text) hover:bg-(--surface-2) hover:text-(--text)";

export const TUTOR_MESSAGE_CLASSES =
  "rounded-(--radius-small) border border-(--line) bg-(--surface) p-4.5";

export const ORBIT_ARROW_CLASSES =
  "absolute top-(--orbit-block) grid aspect-square w-6.5 -translate-1/2 place-items-center rounded-(--radius-pill) border border-(--loop-edge) bg-(--surface) text-(--accent-text) nth-of-type-[odd]:left-[34%] nth-of-type-[even]:left-[66%] nth-of-type-[n+3]:top-[calc(100%-var(--orbit-block))] nth-of-type-[n+3]:[&>svg]:rotate-180";