import { BookOpen, GitBranch, Lightbulb } from "lucide-react";

// DRAFT COPY: learning approach based on the owner's foundations-first brief.
export const LEARNING_METHOD_COPY = {
  label: "Understanding comes first",
  heading: "Go beyond getting it to work.",
  description: "Following a tutorial can get you to the end of a project. Understanding the ideas helps you build something of your own.",
  steps: [
    {
      number: "01", icon: BookOpen, title: "Build a mental model",
      description: "Start with a clear explanation. Connect a new idea to the programming concepts you already know.",
      from: "A line of code", to: "The idea behind it",
    },
    {
      number: "02", icon: GitBranch, title: "Follow what happens",
      description: "Trace a value, a function call, or a request. Use diagrams and small examples to see how the pieces connect.",
      from: "Input", to: "Behavior", end: "Result",
    },
    {
      number: "03", icon: Lightbulb, title: "Explain your reasoning",
      description: "Predict the result before checking it. Ask what would change, what would stay the same, and why.",
      from: "What happens?", to: "Why?",
    },
  ],
} as const;