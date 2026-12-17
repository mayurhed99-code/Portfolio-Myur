# Antigravity Rules — Mayur Hedau Portfolio

You are building a personal developer portfolio. Dark, technical, minimal.
None of the projects are deployed, so each one is presented as a detailed case study: video, screenshots, architecture diagram, API docs and source code. There are no "Live Demo" buttons.

## Source of truth
- Read `CLAUDE.md` (stack, structure, conventions) and `SPEC.md` (sections, design, content) before starting any task.
- If this file conflicts with them, `SPEC.md` wins on content and design, `CLAUDE.md` wins on code and structure.
- Never invent project facts, metrics, users or numbers. Items marked `TODO` in `SPEC.md` stay as placeholders until the owner provides them.

## Stack (fixed)
- React 18 + Vite + TypeScript
- Tailwind CSS, React Router, Framer Motion, lucide-react, Mermaid
- Static site only. No backend, CMS, database or auth.
- Do not add dependencies or a UI kit without asking first.

## Structure
- Components in `src/components/{layout,home,project,ui}`, pages in `src/pages`, content in `src/data`.
- All project content goes in `src/data/projects.ts`. Never hard-code project text in components.
- Media lives in `public/projects/<slug>/` (screenshots, demo video, architecture, Postman/OpenAPI files).
- Do not reorganize folders without asking.

## Design
- Dark theme only. Use the color tokens from `SPEC.md` through CSS variables; no ad-hoc hex values.
- Inter for UI, JetBrains Mono for code, labels and badges.
- One accent color. 1px borders, 6–8px radius, no heavy shadows.
- Subtle animation only, and respect `prefers-reduced-motion`.
- Mobile-first. Check 375px, 768px and 1280px.

## Project case-study page
Render blocks in this order and hide any block that has no data:
1. Header (title, status badge, tech badges, GitHub)
2. Video demo
3. Screenshot gallery with lightbox
4. Overview
5. Key features
6. Architecture diagram
7. API docs (endpoint table, Swagger/OpenAPI link, Postman download)
8. Challenges and decisions
9. Run locally
10. Source links

## Code quality
- Functional components and hooks. Typed props. One component per file.
- Split files that grow past ~150 lines.
- Semantic HTML, alt text on every image, visible focus states, keyboard-friendly lightbox.
- Lazy-load images and video.
- No `any`, no unused code, no console logs in committed code.

## Workflow
- Work in small steps following the build order in `SPEC.md`. Finish and verify one step before starting the next.
- Before declaring a task done, run `npm run lint` and `npm run build` and fix all errors.
- For visual changes, check the result in the browser at mobile and desktop widths.
- Summarize what changed and list any assumptions or open TODOs at the end of each task.
- Ask before destructive actions (deleting files, rewriting history, force-pushing).

## Writing style for site copy
- Short, specific, technical. No marketing fluff, no buzzwords.
- Lead with what was built and how, then the result.
- No stock illustrations or emoji as decoration.

## Never
- Add fake or dead live-demo links.
- Commit secrets, `.env` files or personal phone numbers beyond what the owner approves for the contact section.
- Claim a project is deployed, hosted or production-ready unless it is.
