# CodeSheriff Portfolio

A professional Next.js portfolio for CodeSheriff, built with the App Router, Tailwind CSS, and GSAP.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Project structure

- `app/` — root layout, page composition, global styles
- `components/layout/` — header, footer, mobile nav, scroll progress bar
- `components/sections/` — one component per page section (hero, portfolio, services, etc.)
- `components/ui/` — shared UI primitives (e.g. `SectionHeading`)
- `data/site.ts` — all site content: profile, projects, services, stack, experience, testimonials, etc.
- `hooks/` — reusable GSAP animation hooks
- `types/` — shared TypeScript interfaces for the data above

## Update portfolio details

Profile text, projects, services, stack items, experience, and social links all live in `data/site.ts`, typed against `types/index.ts`.
