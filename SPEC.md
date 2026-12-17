# SPEC.md — Portfolio Website

**Owner:** Mayur Hedau — Full-Stack Developer (Java, Spring Boot & React)
**Goal:** Show recruiters real engineering depth even though no project is deployed. Every project is a proof-of-work case study, not a card with a dead Live Demo button.
**Vibe:** Dark developer theme. Professional, technical, minimal.

---

## 1. Design

### Colors
| Token | Value | Use |
|---|---|---|
| `--bg` | `#0B0F14` | page background |
| `--surface` | `#11161D` | cards, panels |
| `--surface-2` | `#171D26` | hover, code blocks |
| `--border` | `#222B36` | 1px borders |
| `--text` | `#E6EDF3` | primary text |
| `--muted` | `#8B98A5` | secondary text |
| `--accent` | `#3DDC97` | links, active, focus (single accent) |
| `--warn` | `#F5B544` | "In progress" badge |

### Typography
- UI: Inter (400/500/600)
- Code, labels, badges, nav: JetBrains Mono
- Headings: tight tracking, sizes 40 / 28 / 20 / 16

### Components feel
- 1px borders, 6–8px radius, no heavy shadows
- Tech badges in mono, small, outlined
- Terminal-style touches used sparingly (e.g. `$ whoami` in hero, a blinking cursor)
- Subtle scroll fade-ins only

---

## 2. Home page sections

### Navbar
- Left: `mayur.dev` (or name) in mono
- Right: Projects, About, Skills, Contact, Resume (download)

### Hero
- Name, role line: "Full-Stack Developer — Java, Spring Boot & React"
- One-sentence summary (real-time systems, secure APIs, Dockerized deployments)
- Buttons: **View Projects**, **GitHub**, **Resume**
- Small terminal-style snippet or stack line

### Projects (main focus)
- Grid of 6 project cards (see section 4)
- Card shows: title, tagline, 4–5 tech badges, status badge, thumbnail, and small icons showing which proof is available (video, screenshots, architecture, API docs, GitHub)
- Click opens `/projects/:slug`
- Featured order: StormAPI, PocketOps, Emergency Healthcare System, then the rest

### Proof strip (below the grid)
Short explainer so recruiters understand why nothing is "live":
> "These projects run locally with Docker. Each has a video walkthrough, screenshots, architecture, API docs and full source code."

### About
- 3–4 lines: MCA student at SPIT Mumbai (CGPA 8.02, pursuing), focus on backend and real-time systems
- Achievements: MAH MCA CET 99.37 percentile (Rank 144), NIMCET AIR 1185
- Links to LeetCode and GitHub

### Skills
Grouped, minimal chips:
- Languages: Java, JavaScript, Python, SQL
- Frontend: React.js, HTML, CSS
- Backend: Spring Boot, Hibernate, Spring Data JPA, REST APIs, JWT
- Databases: MySQL, PostgreSQL, Firebase, Redis
- DevOps: Docker, AWS EC2, Nginx, Git, GitHub Actions, Linux
- Core: DBMS, OOP, DSA, OS, Computer Networks

### Contact
- Email, LinkedIn, GitHub, phone optional
- Simple mailto button (no backend form)

### Footer
- Copyright, "Built with React + Tailwind", GitHub link to the portfolio repo

---

## 3. Project case-study page (`/projects/:slug`)

Each page must include these blocks, in this order. Hide any block with no data.

| # | Block | Content |
|---|---|---|
| 1 | Header | Title, tagline, period, status badge, tech badges, **GitHub** button |
| 2 | Video demo | 1–3 min screen recording with narration or captions. Chapter list under the video (e.g. 0:00 login, 0:30 dashboard) |
| 3 | Screenshots | 5–8 real screenshots, captioned, lightbox with keyboard navigation |
| 4 | Overview | Problem, solution, who uses it (roles) |
| 5 | Key features | 4–6 bullets, specific and technical |
| 6 | Architecture | Diagram (Mermaid or SVG) plus 3–5 lines explaining data flow and design choices |
| 7 | API docs | Endpoint table (method, path, auth, description), Swagger/OpenAPI link or embedded viewer, **Download Postman collection** button |
| 8 | Challenges and decisions | 2–4 items: problem → decision → result |
| 9 | Run locally | `git clone`, env setup, `docker compose up`, URLs and test credentials. Same as the README |
| 10 | Source | GitHub repo link, README link |

### Proof checklist per project (tracked in `projects.ts`)
- [ ] 5+ screenshots in `public/projects/<slug>/screenshots/`
- [ ] Demo video (YouTube unlisted ID or `demo.mp4`)
- [ ] GitHub README with setup, features, screenshots, architecture
- [ ] Architecture diagram
- [ ] Postman collection and/or `openapi.yaml`

---

## 4. Projects content

Facts below come from the resume. Items marked TODO need your input. Do not invent anything.

### StormAPI — Real-Time API Benchmarking Platform
- Period: Aug 2026 – Sep 2026 · Status: Runs locally / Docker
- Stack: React, Spring Boot, MySQL, Redis, Docker, JWT, WebSocket, Nginx, AWS EC2
- Highlights:
  - Redis stores live benchmark metrics (request counts, failures, latency samples), reducing repeated database writes during a test run
  - Concurrent HTTP request execution using Java 21 virtual threads and a Semaphore, configurable up to 250 concurrent requests
  - WebSocket streaming of latency, throughput and error-rate metrics in real time
- Diagram idea: React dashboard → Nginx → Spring Boot (virtual threads + Semaphore) → target API; metrics → Redis → WebSocket → dashboard; results → MySQL
- Video idea: configure a test, start a run, show live charts, show final report

### PocketOps — Mobile DevOps Monitoring & Management Platform
- Period: Jun 2026 – Jul 2026 · Status: Runs locally / Docker
- Stack: Flutter, Spring Boot, Docker, JWT, gRPC, WebSocket
- Highlights:
  - Mobile dashboard to monitor and manage Dockerized microservices with real-time infrastructure insights
  - JWT authentication, WebSocket live monitoring, container log streaming, instant service-failure notifications
  - Secure backend for remote Docker container management, cloud-ready for self-hosted infrastructure
- Diagram idea: Flutter app → Spring Boot (JWT) → gRPC agent → Docker daemon; WebSocket for logs and alerts
- Video idea: phone screen recording, showing stopping a container, live logs and a failure notification

### Emergency Healthcare System — Real-Time Emergency Coordination Hub
- Period: May 2026 – Jun 2026 · Status: Runs locally
- Stack: React, Spring Boot, MySQL, JWT, JPA, Axios, SMTP/SMS
- Highlights:
  - 15+ JPA entities with role-based workflows for hospitals, doctors, drivers, administrators and patients
  - Hospital-matching logic using medical specialization, bed availability and ambulance availability
  - Stateless JWT auth, BCrypt hashing, OTP verification, Spring Security RBAC, automated SMS/email notifications and persistent status history
- Diagram idea: roles → React → Spring Security filter chain → services → MySQL; notification service → SMTP/SMS
- Include: ER diagram screenshot (strong proof of the 15+ entities)

### DevDNA
- TODO: tagline, stack, 3 highlights, period

### QueryMind
- TODO: tagline, stack, 3 highlights, period

### E-Prescription System
- TODO: tagline, stack, 3 highlights, period

---

## 5. Non-goals
- No backend, CMS, database or login on the portfolio itself
- No fake "Live Demo" links
- No blog (can be added later)
- No light theme (can be added later)

## 6. Quality bar
- Lighthouse: Performance 95+, Accessibility 95+, SEO 95+
- Works on mobile (375px) through desktop
- Every image has alt text; video has captions or chapter list
- Page title and meta description per route; Open Graph image for the home page
- Resume PDF downloads correctly

## 7. Build order
1. Scaffold Vite + React + TS + Tailwind, theme tokens, fonts
2. `profile.ts`, `projects.ts` and the `Project` type
3. Layout (navbar, footer) and Home sections
4. Project card grid
5. Case-study page with all blocks
6. Add real assets for StormAPI first, then the other projects
7. SEO, accessibility pass, Lighthouse, deploy to Vercel/Netlify
