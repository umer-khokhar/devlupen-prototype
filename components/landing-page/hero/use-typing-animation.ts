"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { HYDRATION_STORE, TYPING_ANIMATION } from "./typing-animation-config";
import type { TypingPhase } from "./typing-animation.types";
import { usePrefersReducedMotion } from "../shared/use-prefers-reduced-motion";

// Looping adaptation of Magic UI's TypingAnimation (MIT; see magic-ui-license.txt).
export function useTypingAnimation(text: string) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, TYPING_ANIMATION.viewport);
  const reduceMotion = usePrefersReducedMotion();
  const hydrated = useSyncExternalStore(HYDRATION_STORE.subscribe, HYDRATION_STORE.getSnapshot, HYDRATION_STORE.getServerSnapshot);
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<TypingPhase>("typing");
  const [paused, setPaused] = useState(false);
  const length = Array.from(text).length;
  const enabled = hydrated && reduceMotion === false;

  useEffect(() => {
    if (!enabled || !inView || paused || length === 0) return;
    const delay = phase === "pause" ? TYPING_ANIMATION.pauseDelay
      : phase === "restart" ? TYPING_ANIMATION.restartDelay
      : phase === "deleting" ? TYPING_ANIMATION.deleteSpeed
      : count === 0 ? TYPING_ANIMATION.delay : TYPING_ANIMATION.typeSpeed;
    const timer = setTimeout(() => {
      if (phase === "pause") setPhase("deleting");
      else if (phase === "restart") setPhase("typing");
      else if (phase === "deleting") {
        setCount(value => Math.max(0, value - 1));
        if (count <= 1) setPhase("restart");
      } else {
        setCount(value => Math.min(length, value + 1));
        if (count >= length - 1) setPhase("pause");
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [count, enabled, inView, length, paused, phase]);

  return {
    ref,
    count: enabled && !paused ? count : length,
    active: enabled && inView && !paused,
    state: !enabled ? "static" : paused ? "paused" : !inView ? "offscreen" : phase,
    enabled,
    paused,
    togglePause: () => setPaused(value => !value),
  };
}