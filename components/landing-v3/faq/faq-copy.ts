import type { FaqItem } from "./faq.types";

export const FAQ_HEADING = "Frequently asked questions";

// DRAFT COPY: preview availability and where to begin until lessons are published.
export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "Who is Devlupen for?",
    answer: "Self-taught developers, beginners with basic programming knowledge, and aspiring software engineers who want a deeper understanding of what they build. The preview uses JavaScript.",
  },
  {
    question: "Is this only about working with AI?",
    answer: "No. Programming concepts, problem solving, and understanding applications come first. Working thoughtfully with AI builds on those foundations.",
  },
  {
    question: "What can I read today?",
    answer: "The lesson preview on this page covers object references and copies. The full lessons are still being written.",
  },
  {
    question: "Where should I begin?",
    answer: "Open the preview and predict which count will change. Use Update alias to check, then follow the diagram to see why.",
  },
];
