"use client";

import type { MotionRevealProps } from "./motion-reveal.types";
import { useRevealAnimation } from "./use-reveal-animation";

// Adapted from Magic UI's Blur Fade pattern: no blur, visible SSR, reduced motion.
export function MotionReveal({ children, as: Tag = "div", className, step = 0 }: MotionRevealProps) {
  const { scope, finish } = useRevealAnimation(step);

  return (
    <Tag ref={scope} className={className} onFocusCapture={finish} data-motion-reveal>
      {children}
    </Tag>
  );
}