# CLAUDE.md — Mayur Hedau Portfolio

Personal developer portfolio. Dark, technical, minimal. Since none of the projects are deployed, every project is presented as a **detailed case study** (screenshots, video, architecture, API docs, source) instead of a "Live Demo" button. Read `SPEC.md` for sections and content.

## Tech stack
- React 18 + Vite + TypeScript
- Tailwind CSS (utility classes only; no CSS-in-JS)
- React Router (`/` home, `/projects/:slug` case study)
- Framer Motion for subtle animations only
- Mermaid (`mermaid` npm package) for architecture diagrams
- `lucide-react` for icons
- Deploy target: Vercel or Netlify (static build, no backend)

## Folder structure
```
src/
  components/
    layout/        # Navbar, Footer, Section wrapper
    home/          # Hero, About, Skills, ProjectsGrid, Contact
    project/       # Gallery, VideoPlayer, ArchitectureDiagram,
                   # ApiDocs, TechBadges, SourceLinks, StatusBadge
    ui/            # Button, Badge, Card, CodeBlock
  data/
    projects.ts    # SINGLE source of truth for all project content
    profile.ts     # name, links, summary, skills, education
  pages/
    Home.tsx
    ProjectDetail.tsx
  types/
    project.ts     # Project interface
  styles/
    index.css      # Tailwind directives + CSS variables
public/
  projects/<slug>/
    screenshots/   # 01-login.png, 02-dashboard.png ...
    demo.mp4       # optional local video (or use youtubeId)
    architecture.svg
    postman_collection.json
    openapi.yaml
  resume/Mayur_Resume_Full_Stack.pdf
```

## Data rules
- All project content lives in `src/data/projects.ts`. Never hard-code project text inside components.
- Each project follows the `Project` type: `slug, title, tagline, period, status, stack[], highlights[], problem, features[], challenges[], screenshots[], video, architecture, api, links`.
- `status` values: `"Runs locally"`, `"Docker Compose ready"`, `"In progress"`. Never show a fake or dead live link.
- If a media asset is missing, the component hides that block gracefully. Do not render empty placeholders in production.
- Use only facts from the resume and project READMEs. Do not invent metrics, users or numbers.

## Project case-study page order
1. Header: title, tagline, status badge, tech badges, GitHub button
2. Video demo (1–3 min)
3. Screenshot gallery with lightbox
4. Overview: problem and solution
5. Key features and engineering highlights
6. Architecture diagram (Mermaid or SVG)
7. API documentation (endpoint table, Swagger/OpenAPI link, Postman download)
8. Challenges and decisions
9. Run locally (copy-paste commands, mirrors the GitHub README)
10. Source code links

## Styling rules
- Dark theme only. Colors come from CSS variables in `index.css`, exposed through the Tailwind config. No ad-hoc hex values in components.
- Fonts: Inter for UI text, JetBrains Mono for code, labels and badges.
- Minimal: 1px borders, small radius (6–8px), no heavy shadows, no gradients except one subtle accent glow in the hero.
- One accent color. Use it for links, active states and focus rings.
- Spacing on a 4px scale. Max content width 1100px. Sections separated by generous vertical padding.
- Animations: fade/slide-up on scroll, 200–300ms, respect `prefers-reduced-motion`.
- Responsive and mobile-first. Test at 375px, 768px and 1280px.

## Code conventions
- Functional components and hooks only. Props typed with interfaces.
- One component per file, PascalCase file names.
- Keep components small; extract when a file passes ~150 lines.
- Accessible by default: semantic HTML, alt text on every screenshot, visible focus states, keyboard-navigable lightbox.
- Lazy-load images and video (`loading="lazy"`, `preload="metadata"`).
- No unused dependencies. Do not add a UI kit.

## Commands
```
npm install
npm run dev      # local dev server
npm run build    # production build
npm run preview  # preview the build
npm run lint
```

## Do / Don't
- DO keep the site fast (Lighthouse 95+ target) and content-driven.
- DO ask before adding a new dependency or changing the folder structure.
- DON'T add a backend, CMS or database.
- DON'T use stock illustrations or emoji as decoration.
- DON'T write marketing fluff; keep copy short, specific and technical.
