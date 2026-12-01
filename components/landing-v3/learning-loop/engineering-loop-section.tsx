import { LEARNING_LOOP_COPY } from "./learning-loop-copy";
import { LearningLoopDiagram } from "./learning-loop-diagram";
import { LearningLoopCards } from "./learning-loop-cards";

export function EngineeringLoopSection() {
  return (
    <section aria-labelledby="engineering-loop-heading" className="mx-auto max-w-(--content-width) px-(--gutter) pb-(--section-space)">
      <h2 id="engineering-loop-heading" className="mx-auto max-w-[24ch] text-center text-(length:--editorial-title) leading-[1.12] font-medium tracking-tight [font-family:var(--heading-font)]">{LEARNING_LOOP_COPY.heading}</h2>
      <LearningLoopDiagram />
      <LearningLoopCards />
    </section>
  );
}