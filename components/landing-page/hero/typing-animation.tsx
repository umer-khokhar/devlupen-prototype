"use client";

import { motion } from "framer-motion";
import type { TypingAnimationProps } from "./typing-animation.types";
import { TYPING_ANIMATION, TYPING_CONTROL_COPY } from "./typing-animation-config";
import { useTypingAnimation } from "./use-typing-animation";

export function TypingAnimation({ children, className }: TypingAnimationProps) {
  const { ref, count, active, state, enabled, paused, togglePause } = useTypingAnimation(children);
  const words = children.split(/(\s+)/);
  const cursorIndex = Math.max(0, Array.from(children).slice(0, count).findLastIndex(character => character.trim().length > 0));

  return (
    <span ref={ref} className={`relative ${className ?? ""}`} data-typing-animation data-typing-state={state}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => {
          const start = Array.from(words.slice(0, wordIndex).join("")).length;
          return (
            <span key={wordIndex} className={word.trim() ? "whitespace-nowrap" : undefined}>
              {Array.from(word).map((character, index) => (
                <span key={index} data-typing-character className={`relative ${character.trim() ? "inline-block" : ""} ${start + index < count ? "visible" : "invisible"}`}>
                  {character}
                  {active && start + index === cursorIndex && (
                    <motion.span
                      data-typing-cursor
                      className={`visible absolute inset-y-1 border-r-2 border-current ${count === 0 ? "left-0" : "right-0"}`}
                      animate={{ opacity: [1, 1, 0, 0] }}
                      transition={{ duration: TYPING_ANIMATION.cursorDuration, times: [0, 0.49, 0.5, 1], repeat: Infinity, ease: "linear" }}
                    />
                  )}
                </span>
              ))}
            </span>
          );
        })}
      </span>
      {enabled && (
        <button type="button" onClick={togglePause} className="absolute top-full right-0 mt-1 min-h-6 cursor-pointer rounded-full bg-(--surface) px-2 text-xs leading-normal font-normal tracking-normal text-(--muted) hover:text-(--text) hover:underline">
          {paused ? TYPING_CONTROL_COPY.resume : TYPING_CONTROL_COPY.pause}
        </button>
      )}
    </span>
  );
}