import type { TopicIcon } from "./module-icons";

export type ModuleTopic = { title: string; icon: TopicIcon } & (
  | { status: "live"; href: string }
  | { status: "soon"; href: null }
);

export type LearningModule = {
  number: string;
  title: string;
  pathLabel: string;
  schematic: readonly TopicIcon[];
  description: string;
  topics: readonly ModuleTopic[];
};

export type ModuleCardProps = { module: LearningModule };

export type ModuleSchematicProps = { icons: readonly TopicIcon[] };

export type ModuleTopicRowProps = { topic: ModuleTopic; number: number };