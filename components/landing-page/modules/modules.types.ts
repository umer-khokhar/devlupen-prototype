export type ModuleTopic = { title: string } & (
  | { status: "live"; href: string }
  | { status: "soon"; href: null }
);

export type LearningModule = {
  number: string;
  title: string;
  topics: readonly ModuleTopic[];
};

export type ModuleTopicRowProps = { topic: ModuleTopic; number: number };

export type LearningStage = {
  number: string;
  title: string;
  description: string;
  topics: readonly string[];
  status: "Planned" | "Preview available";
  href: "#lesson-preview" | null;
};
