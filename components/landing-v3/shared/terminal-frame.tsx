import type { TerminalFrameProps } from "./terminal-frame.types";

// Adapted from Magic UI Terminal: keep the window chrome, not the animated
// command sequence, so the preview can contain accessible, static lesson UI.
export function TerminalFrame({ children, title, variant = "glass" }: TerminalFrameProps) {
  const glass = variant === "glass";

  return (
    <div className={glass
      ? "relative rounded-(--radius-card) border border-(--line) bg-(--surface-2) px-2 pb-2 shadow-(--soft-shadow) [--glass-edge:light-dark(rgba(255,255,255,0.7),rgba(255,255,255,0.08))] [--glass-fill:light-dark(rgba(255,255,255,0.65),rgba(20,22,26,0.6))] supports-backdrop-filter:border-(--glass-edge) supports-backdrop-filter:bg-(--glass-fill) supports-backdrop-filter:backdrop-blur-lg min-[900px]:px-3 min-[900px]:pb-3"
      : "overflow-hidden rounded-(--radius-small) border border-(--line) bg-(--surface) shadow-(--soft-shadow)"}>
      <div className={glass
        ? "flex min-h-16 items-center justify-between gap-2 px-2 pt-3 min-[900px]:min-h-18 min-[900px]:px-3 min-[900px]:pt-2"
        : "flex items-center gap-3 border-b border-(--line) px-4 py-3.5 text-[0.6875rem] text-(--muted)"}>
        <div aria-hidden="true" className={glass ? "flex items-center gap-2" : "flex shrink-0 gap-1"}>
          <span className={glass ? "size-3 rounded-full bg-(--accent)/75" : "size-1 rounded-full bg-(--accent)"} />
          <span className={glass ? "size-3 rounded-full bg-(--accent)/50" : "size-1 rounded-full bg-(--accent-line)"} />
          <span className={glass ? "size-3 rounded-full bg-(--accent)/30" : "size-1 rounded-full bg-(--accent-line)"} />
        </div>
        {title}
      </div>
      {children}
    </div>
  );
}