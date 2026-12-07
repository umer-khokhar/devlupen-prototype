import type { LearningModule, LearningStage } from "./modules.types";

export const MODULES_COPY = {
  heading: "A foundation to build on. A path to go further.",
  // DRAFT COPY: path introduction and availability explanation.
  label: "Your learning path",
  pathIntro: "From understanding a small piece of code to reasoning about a whole application. The path grows with you—not with the latest tool.",
  pathNote: "The curriculum is being written. Start with the working lesson preview; the other stages show what’s planned.",
  previewAction: "Explore the lesson preview",
  catalogLabel: "See the planned curriculum",
  comingSoon: "Coming soon",
} as const;

export const LEARNING_MODULES: readonly LearningModule[] = [
  {
    number: "01",
    title: "Think Like an Engineer",
    topics: [
      { title: "JavaScript Core Concepts", href: null, status: "soon" },
      { title: "Problem Solving and Computational Thinking", href: null, status: "soon" },
      { title: "How Applications Work", href: null, status: "soon" },
      { title: "Engineering Habits", href: null, status: "soon" },
      { title: "Approaching Frameworks and Libraries", href: null, status: "soon" },
    ],
  },
  {
    number: "02",
    title: "Work With AI",
    topics: [
      { title: "The Mental Model Shift", href: null, status: "soon" },
      { title: "How AI Coding Tools Work", href: null, status: "soon" },
      { title: "AI-Assisted Development", href: null, status: "soon" },
      { title: "Spec-Driven Development", href: null, status: "soon" },
      { title: "Verifying AI Output", href: null, status: "soon" },
      { title: "Decisions and Judgment", href: null, status: "soon" },
      { title: "Worked Project", href: null, status: "soon" },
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
