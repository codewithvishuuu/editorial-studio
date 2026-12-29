# Editorial Studio

A dark, high-contrast editorial creative studio experience — a single-page site built around oversized serif typography, kinetic type, and restrained motion.

## Highlights

- **Kinetic preloader** — letter-by-letter wordmark entrance, vertical settle ripple, and a bold expanding exit wave behind an upward curtain wipe.
- **Editorial hero** — masked headline reveal with a rotating word showcase and timed media slides.
- **Showreel** — full-bleed video with a custom "Play reel" cursor badge and lightbox.
- **Featured work** — draggable horizontal gallery of project cards with stills and motion.
- **Statement / 3D card deck** — a perspective deck of ten solid-colour brand cards cycling through left, centre, and right slots.
- **Services** — hover-driven list with a floating media preview.
- **About strip** — drag-scroll gallery with an editorial statement.
- **Social row** — single hairline row with mouse-following preview cards.
- **Footer** — edge-to-edge fitted `STUDIOSIZE` wordmark with a three-column meta bar and back-to-top control.

## Tech stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- GSAP + ScrollTrigger
- Lenis smooth scrolling

## Repository structure

```
.
├─ frontend/   Next.js application (app, components, hooks, lib, public assets)
└─ backend/    Reserved for backend services, database schemas, and API integrations
```

## Getting started

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:3000.

Production build:

```bash
cd frontend
npm run build
npm run start
```

## Environment

The backend directory is a placeholder for future API and database work. Copy `backend/.env.example` to a local env file when variables are needed; secrets are never committed.
