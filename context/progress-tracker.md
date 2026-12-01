# Devlupen landing v3 — progress

**Current status: homepage built; current design direction approved by the owner on December 1, 2026.** The owner prefers this fuller, foundations-first version over the compact redesign. Preserve its depth, working examples, generous spacing and visual character. Design approval does not mean the unpublished curriculum or draft copy is finished.

**Positioning:** Help self-taught developers, beginners with basic programming knowledge, and aspiring software engineers understand programming, strengthen engineering fundamentals, think independently and build software in the AI era. Fundamentals come first; AI supports the work rather than replacing judgment.

## Current page order

All 12 entries below render on `/`, including the header and footer.

| Stage | Current implementation |
| --- | --- |
| 1. Header | Built. Compact sticky navbar with local orange wolf brand icon, **Learning Path** (`#learning-path`), **About** (`#about`), theme toggle and **Explore a lesson** (`#lesson-preview`). Mobile drawer, Escape-to-close, expanded-state announcement and skip link. No unavailable Docs or sign-in link. |
| 2. Hero | Built. Restored centered, two-tone headline: **Understand what you build. Think beyond the tutorial.** Supporting copy introduces structured lessons, programming foundations, understanding software and engineering judgment with AI. CTAs: **Explore a lesson** and **See the learning path**. |
| 3. Lesson preview | Built. Wide glass-edged frame with local orange artwork. **Object references vs. copies** has Overview, Diagram, Code and Question tabs. The Overview includes a working **Update alias** experiment and Reset: the original count changes while the shallow copy stays at 1. Labelled as a preview, not a published lesson. |
| 4. Learning method | Built. **Go beyond getting it to work.** Three illustrated explanations: Build a mental model, Follow what happens, Explain your reasoning. Shows how the learning approach differs from merely completing a tutorial. |
| 5. Learning outcomes | Built. **From knowing syntax to thinking like an engineer.** Restored seven-topic tabbed showcase: JavaScript, Problem solving, Applications, Frameworks, Specs, Verification and Judgment. Each includes an illustrative technical example. Tab rail scrolls on narrow screens. |
| 6. Learning path | Built. **A foundation to build on. A path to go further.** A four-stage numbered roadmap covers programming concepts, JavaScript, applications and AI-assisted development. JavaScript links to the working preview; other stages are marked Planned. **See the planned curriculum** expands the two existing modules and all 12 Coming soon topics. Path and module data live in one typed data file; the layout is not a fixed two-module comparison. |
| 7. AI-era development | Built. **Let AI help with the code. Keep the understanding.** Editorial text about context, review and verification sits beside an illustrative cart-total correction checked against an explicit requirement. |
| 8. Engineering loop | Built. Restored **A simple loop for working with AI**: Learn the idea → Specify the task → Work with AI → Verify the result. Desktop orbit becomes a vertical loop on mobile, followed by four explanatory cards. No standalone scripted tutor promotion is rendered. |
| 9. About | Built. A text-only note signed by Umer Khokhar explains the foundations-first purpose and that the curriculum is still being written. Copy remains marked for owner rewriting; no portrait placeholder is rendered. |
| 10. FAQ | Built. Four native disclosures cover audience, whether Devlupen is only about AI, what can be read today and where to begin. Pricing and unavailable-feature promises are omitted. No pricing TODO is displayed. |
| 11. Final CTA | Built. Substantial framed panel: **Your next step is a clearer understanding.** Includes **Explore a lesson**, **See the learning path** and local decorative orange artwork on desktop; artwork is hidden on mobile. |
| 12. Footer | Built. Small brand signature, **Programming foundations. Independent thinking. Better judgment with AI.**, working Learning Path and About anchors, and copyright. No oversized repeat wordmark or invented external links. |

## Design baseline

- Keep the fuller educational page. Do not compress it back into short marketing strips or replace the centered hero with the rejected split-hero treatment without a new request.
- White (`#ffffff`) light-mode background; dark mode supported. Rubik headings, Inter body and JetBrains Mono code load through `next/font`.
- Orange `#FF580C` is the only accent. Dark primary buttons invert in dark mode; small orange text uses the contrast-adjusted accent token.
- Opaque fills for buttons, icon backgrounds and numbered badges. Glass is used for framed previews, not as a substitute for readable content surfaces.
- Artwork appears around the hero lesson preview and in the closing panel. Keep the other sections focused on code, diagrams and explanations.
- Keep module content data-driven. Distinguish working previews from planned lessons; never give unpublished topics links to missing routes.

## Remaining content and release items

- Confirm the final logo: the current local wolf icon remains instead of the original brief’s “D” mark.
- Review draft wording in the hero/positioning, learning method, illustrative examples, learning-path descriptions, engineering-loop explanations, About, FAQ and closing invitation. Layout approval is recorded separately from copy finalization.
- Publish real documentation lessons and update the primary action when a suitable route exists. **Explore a lesson** currently works through `#lesson-preview`; `/docs` is not used by the homepage. Full lessons are not available yet.
- Confirm pricing before adding any pricing answer. Provide real Contact, GitHub or social destinations before adding those links; none are invented.
- No sign-in, live AI tutor, deployment or release is claimed.

## Latest verification

**Rebuild checks — December 1, 2026:** Lint, TypeScript, production build and `git diff --check` passed. Desktop/mobile browser reviews and overflow checks covered 320, 375, 390, 768, 1024, 1440 and 1920 px in light and dark mode. Keyboard tab selection, skip-link focus, mobile drawer opening/Escape/navigation, experiment update/reset, curriculum expansion, FAQ and theme toggle were verified. All homepage links resolve locally. Sampled visible-text contrast checks found no failures in either theme; this was not a full accessibility audit. Reduced-motion emulation found no active animation.

**Tracker update:** Matched this record against the current page composition, content files and saved browser-check results after the owner approved the direction. Only this tracker was edited in this update; application checks were not rerun for the documentation-only change.
