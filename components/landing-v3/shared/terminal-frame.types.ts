import type { ReactNode } from "react";

export type TerminalFrameProps = {
  children: ReactNode;
  title: ReactNode;
  variant?: "glass" | "compact";
};