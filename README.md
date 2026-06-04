# Israel Jan. Otieno — Systems & Automation Specialist Website

Premium dark-theme personal brand website for Israel Jan. Otieno, positioned as a systems architect, workflow automation specialist, CRM strategist, and digital operations consultant.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js
- GSAP
- React Icons

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to view the site.

## Production Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Structure

- `app/layout.tsx` — global metadata, fonts, and root layout.
- `app/page.tsx` — page sections and interaction orchestration.
- `app/globals.css` — Tailwind theme tokens, dark theme, and reusable visual utilities.
- `components/` — reusable UI, reveal animation, counter, portrait, and Three.js hero components.
- `lib/site-data.ts` — central content model for tools, services, metrics, projects, testimonials, and links.
