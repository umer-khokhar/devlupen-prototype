# AGENTS.md: Devlupen Landing Page

## Scope

The landing page at `/` is finalized. The current implementation in `app/page.tsx` and `components/landing-page/` is the source of truth for its section order, copy, visuals, links, and behavior. This file describes that implementation. If these notes drift from the page, update the notes; change the page only when the owner explicitly requests it. A review or documentation request does not authorize a redesign, component replacement, or dead-code cleanup.

Devlupen helps self-taught developers build programming foundations, understand how applications work, and use AI with engineering judgment. Keep the voice plain, direct, and welcoming.

The current stack is Next.js App Router, TypeScript, React, Tailwind CSS, Lucide, and Framer Motion. This checkout has no `/docs` route. The repository has a reference screenshot at `public/refference-design.png`; it is historical layout reference only. Do not copy third-party branding, artwork, or content from it.

## Current page, in order

`app/page.tsx` composes the following. Read the referenced folders for the full copy and behavior rather than duplicating it here.

| # | Section | What the current page renders |
|---|---|---|
| 1 | Header (`header/`) | Orange wolf logo and Devlupen wordmark, **Learning Path** and **About** links, a light/dark toggle, and **Explore a lesson**. The mobile navigation opens in a native dialog. The header includes a skip-to-content link. |
| 2 | Hero (`hero/`) | **For self-taught developers**, followed by **Understand what you build.** and the orange typed line **Think beyond the tutorial.** The description introduces the foundations-first approach. Actions are **Explore a lesson** and **See the learning path**. |
| 3 | Lesson preview (`lesson-preview/`) | A glass-edged **Lesson preview** for **Object references vs. copies**, with **Overview**, **Diagram**, **Code**, and **Question** tabs. The overview lets readers update an alias and reset the example to see how a reference differs from a shallow copy. This is a local demonstration, not a published docs lesson. |
| 4 | Learning method (`learning-method/`) | **Go beyond getting it to work.** Three steps: build a mental model, follow what happens, and explain your reasoning. |
| 5 | Learning outcomes (`learning-outcomes/`) | **From knowing syntax to thinking like an engineer.** Seven tabs pair outcomes with illustrative previews: JavaScript, problem solving, applications, frameworks, specs, verification, and judgment. |
| 6 | Learning path (`modules/`) | **A foundation to build on. A path to go further.** A four-stage path from programming concepts through working with AI. The JavaScript stage links to the preview. **See the planned curriculum** expands the topics for **Think Like an Engineer** and **Work With AI**. |
| 7 | Development in the AI era (`spec-example/`) | **Let AI help with the code. Keep the understanding.** An illustrative cart-total review uses a spec to catch the difference between adding and multiplying, then checks the result. The section emphasizes giving context, reviewing the code, and verifying the result. |
| 8 | Engineering loop (`learning-loop/`) | **A simple loop for working with AI.** The numbered diagram and supporting cards show **Learn the idea → Specify the task → Work with AI → Verify the result**. The desktop route has a pausable tracer. |
| 9 | About (`about/`) | **Why I'm building Devlupen**, with the current author note and Umer Khokhar byline. |
| 10 | FAQ (`faq/`) | Four native disclosures cover the intended audience, whether the site is only about AI, what readers can open today, and where to begin. |
| 11 | Final call to action (`final-cta/`) | **Your next step is a clearer understanding.** Repeats the lesson and learning-path actions and uses the same abstract artwork on desktop. |
| 12 | Footer (`footer/`) | The wolf logo with the Devlupen wordmark, **Programming foundations. Independent thinking. Better judgment with AI.**, **Learning Path** and **About** links, and a copyright line. |

Paths in the table are relative to `components/landing-page/`. `shared/landing-copy.ts` supplies the brand name and description used by the hero and page metadata.

## Navigation and curriculum

- **Explore a lesson** goes to `#lesson-preview`; **Learning Path** and **See the learning path** go to `#learning-path`; **About** goes to `#about`. Keep these existing targets working. Do not point current calls to action at an unimplemented `/docs` route.
- `components/landing-page/modules/modules.ts` is the typed source for the path stages, modules, and topics. Topic statuses are `live` or `soon`; the current topics are planned and show **Coming soon** without a link. A local preview does not make a full topic live.
- Preserve the distinction between real content and illustrative examples. Do not add unsupported claims about pricing, paid access, videos, an AI tutor, outcomes, or lesson availability. Do not invent testimonials, statistics, or endorsements.

## Design and motion

- `components/landing-page/shared/landing-theme.ts` defines the scoped tokens on `[data-devlupen-landing]`. The current light background is `#ffffff`, with a pale `#f7f8fa` secondary surface and `#e5e7eb` borders. Dark mode uses `#0b0c0f` for the page and `#14161a` for the primary surface. Orange `#ff580c` is the brand accent; use the existing `--accent-text` token for accented text. The primary pills are dark ink in light mode and invert in dark mode. Code panels stay dark.
- `components/landing-page/shared/fonts.ts` loads Rubik (headings, 500/600), Inter (body, 400/500), and JetBrains Mono (code and labels, 400/500) through `next/font/google`. The landing page uses Tailwind utilities and primarily switches to its desktop layout at 900px.
- The current brand mark is `public/Orange Wolf Profile Icon.png`. `public/3d-abatracts/shape3.png` is used behind the lesson preview and in the final CTA. The preview art loads eagerly, and the closing art uses lazy loading and is hidden below 900px. Decorative artwork uses empty alt text and is hidden from assistive technology.
- The theme is scoped to the landing page, follows the system preference by default, and persists a manual selection locally. Preserve both modes and visible keyboard focus.
- The approved motion includes entrance reveals, the hero typing loop, and the desktop learning-loop tracer. Preserve the reduced-motion behavior and existing pause/resume controls. Do not add new autoplay effects without approval.

## Engineering and verification

- For explicitly requested landing changes, use `components/landing-page/` and keep `app/page.tsx` as the composition entry point. Prefer small server components; keep client code where interaction or motion requires it. Keep copy and structured data near the section that uses them.
- For new or explicitly revised UI, prefer an existing Magic UI or shadcn/ui component when it fits the approved design, behavior, and dependencies. Use custom UI when those options do not fit. The current styles, native controls, and Magic UI adaptations are part of the approved implementation. Do not retrofit them solely to change component libraries.
- Read `context/code-standards.md` for supporting conventions. This file governs scope and takes precedence where older notes conflict with the finalized page or these component-library rules.
- Ask before adding dependencies. Keep docs, global styles, shared components, package and lock files, config, `context/`, and earlier landing work outside the scope of a landing change unless explicitly requested. Remove unused code only when cleanup is requested and its scope has been verified. Do not commit, push, or deploy unless asked.
- For page code changes, run lint, type-check, and build. For visual or interaction changes, check both themes and widths of 320, 375, 768, 1024, 1440, and 1920px. Check for overflow, visible keyboard focus, correct anchor navigation, reduced motion, and WCAG AA text contrast. For documentation-only edits, verify the diff and confirm the page code is unchanged.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
