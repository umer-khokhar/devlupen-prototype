import type { ReactNode } from "react";

export type MotionRevealProps = {
  children: ReactNode;
  as?: "div" | "span";
  className?: string;
  step?: 0 | 1 | 2 | 3 | 4 | 5;
};