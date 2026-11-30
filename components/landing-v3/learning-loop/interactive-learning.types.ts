import type { ReactNode } from "react";

export type LearningExperience = {
  number: string;
  title: string;
  description: string;
  kind: "learn" | "visualize" | "experiment" | "understand";
};

export type LearningExperienceCardProps = {
  experience: LearningExperience;
};

export type LearningWorkspaceProps = {
  introduction: ReactNode;
  panels: readonly ReactNode[];
};