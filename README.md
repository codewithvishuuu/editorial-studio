# editorial-studio

A dark, high-contrast editorial creative studio experience built around oversized serif typography, kinetic motion, and restrained interaction.

## Live Demo & Repo

- **Live Demo:** https://editorial-studio-eight.vercel.app
- **Repository:** https://github.com/codewithvishuuu/editorial-studio

## Screenshots

![Editorial hero with oversized serif headline and full-bleed showcase reel](docs/screenshots/hero.png)

*Hero — cycling editorial typography paired with a full-bleed showcase reel.*

![Featured work horizontal carousel with Alterscope, Divote, Exat and Hot Type project cards](docs/screenshots/featured-work.png)

*Featured work — a draggable horizontal carousel of sharp-edged editorial cards with arrow navigation.*

![Statement section with the 3D perspective rotating client card deck](docs/screenshots/statement-deck.png)

*Statement — the 3D perspective client card deck, captured mid-cycle with left, centre and right cards.*

![Services list with Web design hovered and its large landscape preview visible](docs/screenshots/services-footer.png)

*Services — an active hover state reveals the large landscape preview.*

## Key Features

- Kinetic `STUDIOSIZE` preloader with a left-to-right expanding wave and upward curtain wipe
- Hero with cycling editorial typography and a full-bleed showcase
- Showreel with a GSAP magnetic `PLAY REEL` cursor and lightbox modal
- Sharp-edged draggable Featured Work carousel
- 3D perspective rotating client card deck (`perspective: 1200px`, `rotateY ±22°`, 10 brand cards)
- Interactive Services list with large landscape hover previews
- Social links row with downward-opening landscape hover previews
- Edge-to-edge `STUDIOSIZE` footer wordmark with Lenis smooth-scroll `Back to top ↑`

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- GSAP (ScrollTrigger)
- Lenis Smooth Scroll
- Vercel

## Project Structure

```
.
├── frontend/                  # Next.js 16 App Router application
│   ├── app/                   # Root layout, page, global styles
│   ├── components/            # Preloader, Hero, Showreel, Featured Work, Statement, Services, About, Social, Footer
│   ├── hooks/                 # useReveal, useDragScroll
│   ├── lib/                   # Lenis controller, asset map, site-ready event
│   ├── public/assets/         # Images and video used by the site
│   ├── next.config.ts
│   ├── tailwind.config.ts
│   └── package.json
├── backend/                   # Reserved starter for backend services and API integrations
│   ├── README.md
│   └── .env.example
├── docs/
│   └── screenshots/           # Production screenshots used in this README
│       ├── hero.png
│       ├── featured-work.png
│       ├── statement-deck.png
│       └── services-footer.png
├── README.md
└── .gitignore
```

## Local Development

```bash
cd frontend && npm install && npm run dev
```

Open http://localhost:3000.

Production build and type check:

```bash
cd frontend && npx tsc --noEmit && npm run build
```

## Author

Vishal Kumar — https://github.com/codewithvishuuu
