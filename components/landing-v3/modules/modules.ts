import type { LearningModule, LearningStage } from "./modules.types";

export type { LearningModule } from "./modules.types";

export const MODULES_COPY = {
  heading: "A foundation to build on. A path to go further.",
  // DRAFT COPY: path introduction and availability explanation.
  label: "Your learning path",
  pathIntro: "From understanding a small piece of code to reasoning about a whole application. The path grows with you—not with the latest tool.",
  pathNote: "The curriculum is being written. Start with the working lesson preview; the other stages show what’s planned.",
  previewAction: "Explore the lesson preview",
  catalogLabel: "See the planned curriculum",
  availability: "The lessons are being written. The lesson preview is available now.",
  moduleLabel: "Module",
  comingSoon: "Coming soon",
  // DRAFT COPY: curriculum introduction, availability note and catalog labels.
  description: "Start with how JavaScript behaves. Build toward specifying, reviewing, and testing work with AI.",
  pickerLabel: "Choose a module",
  topicsLabel: "topics",
  catalogHeading: "Explore all topics",
  catalogDescription: "See what’s covered in both modules and what’s still being written.",
  openCatalog: "See all topics",
  closeCatalog: "Hide topics",
} as const;

export const LEARNING_MODULES: readonly LearningModule[] = [
  {
    number: "01",
    title: "Think Like an Engineer",
    // DRAFT COPY: curriculum path label.
    pathLabel: "Foundations",
    schematic: ["braces", "network", "layers"],
    // DRAFT COPY: module description for owner review.
    description: "Understand JavaScript, think through problems and see how applications fit together.",
    topics: [
      { title: "JavaScript Core Concepts", icon: "braces", href: null, status: "soon" },
      { title: "Problem Solving and Computational Thinking", icon: "brain", href: null, status: "soon" },
      { title: "How Applications Work", icon: "network", href: null, status: "soon" },
      { title: "Engineering Habits", icon: "checklist", href: null, status: "soon" },
      { title: "Approaching Frameworks and Libraries", icon: "layers", href: null, status: "soon" },
    ],
  },
  {
    number: "02",
    title: "Work With AI",
    // DRAFT COPY: curriculum path label.
    pathLabel: "AI practice",
    schematic: ["file", "workflow", "flask"],
    // DRAFT COPY: module description for owner review.
    description: "Build on those foundations to specify tasks, work with AI and verify the result.",
    topics: [
      { title: "The Mental Model Shift", icon: "compass", href: null, status: "soon" },
      { title: "How AI Coding Tools Work", icon: "terminal", href: null, status: "soon" },
      { title: "AI-Assisted Development", icon: "workflow", href: null, status: "soon" },
      { title: "Spec-Driven Development", icon: "file", href: null, status: "soon" },
      { title: "Verifying AI Output", icon: "flask", href: null, status: "soon" },
      { title: "Decisions and Judgment", icon: "split", href: null, status: "soon" },
      { title: "Worked Project", icon: "folder", href: null, status: "soon" },
    ],
  },
];

// DRAFT COPY: conceptual learning stages, not claims of published lessons.
export const LEARNING_PATH: readonly LearningStage[] = [
  {
    number: "01", title: "Think in programming concepts",
    description: "Move beyond remembering syntax. Break a problem down, follow the data, and reason about what a program does.",
    topics: ["Problem solving", "Data and control flow", "Engineering habits"],
    status: "Planned", href: null,
  },
  {
    number: "02", title: "Understand JavaScript deeply",
    description: "Build mental models for references, asynchronous work, and the event loop. Predict behavior instead of guessing.",
    topics: ["References and copies", "Async JavaScript", "The event loop"],
    status: "Preview available", href: "#lesson-preview",
  },
  {
    number: "03", title: "See how applications fit together",
    description: "Trace a request through an application. Understand boundaries, data flow, and the problems frameworks help you solve.",
    topics: ["Application structure", "Requests and data", "Approaching frameworks"],
    status: "Planned", href: null,
  },
  {
    number: "04", title: "Build with AI. Keep your judgment.",
    description: "Write clear specifications, review changes, and verify behavior. Know what to delegate and what to decide yourself.",
    topics: ["Clear specifications", "Code review and tests", "Engineering decisions"],
    status: "Planned", href: null,
  },
];
