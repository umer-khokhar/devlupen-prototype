import type { LearningExperience } from "./interactive-learning.types";

// DRAFT COPY: planned learning experience and illustrative reference examples; owner to review.
export const INTERACTIVE_LEARNING_COPY = {
  label: "Interactive learning",
  heading: "Don’t just read it. Understand it.",
  description: "Learn a concept, see how it works, experiment with code, and test your understanding.",
  status: "Planned experience",
  note: "A look at the learning experience being built. These examples are illustrative; the full lessons and AI tutor are not available yet.",
  lesson: "One concept, four ways in: object references.",
  workspace: "Learning workspace",
  topic: "Object references vs. copies",
  modesLabel: "Explore the learning modes",
  exampleLabel: "Illustrative lesson",
  principleLabel: "The mental model",
  principle: "Variables hold references. Objects hold values.",
  principleNote: "Start with that distinction. Then follow what each line changes.",
  file: "references.js",
  visualCaption: "One idea. A clearer mental model.",
  revealAnswer: "Check your reasoning",
  questionNote: "Try explaining it in your own words before you look at the answer.",
  learn: {
    label: "The idea",
    body: "Assigning an object to another variable does not create a new object. Both variables refer to the same one.",
    code: "const original = { count: 0 };\nconst alias = original;",
  },
  visualize: {
    label: "Two names. One object.",
    original: "original",
    alias: "alias",
    object: "{ count: 0 }",
    note: "Both references point to the same object.",
  },
  experiment: {
    label: "Try a local example",
    code: "const copy = { ...original };\nalias.count += 1;",
    update: "Update alias",
    reset: "Reset",
    original: "original.count",
    copy: "copy.count",
    note: "The original changes. The shallow copy’s count stays at 0.",
  },
  understand: {
    label: "Think it through",
    question: "If alias.count changes, what happens to original.count? Why?",
    answerLabel: "An explanation to aim for",
    answer: "It changes too. Both variables refer to the same object—not independent copies.",
  },
} as const;

export const LEARNING_EXPERIENCES: readonly LearningExperience[] = [
  { number: "01", title: "Learn", description: "Clear explanations and practical examples.", kind: "learn" },
  { number: "02", title: "Visualize", description: "See what’s happening behind the code.", kind: "visualize" },
  { number: "03", title: "Experiment", description: "Change a value and discover what happens.", kind: "experiment" },
  { number: "04", title: "Understand", description: "Explain your reasoning. Find what hasn’t clicked yet.", kind: "understand" },
];