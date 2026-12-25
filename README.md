# Raksha | Portfolio

Personal portfolio of Sree Raksha S P, a software engineer in Bangalore. It is a single page covering background, experience, projects, skills, achievements, life outside work and contact details.

## Run it

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

To run the production build:

```bash
npm run build
npm start
```

## What's on the page

- A portrait built from thousands of dots. Move over it to push them, tap to blow it apart.
- Playable mini versions of each project: spam a rate limiter, kill a pod, replay a payment event, run the agents. They are browser simulations, not the real systems.
- Stacking project cards, sliding skill bands, and draggable hobby stickers.

## Tech stack

| Tool | Used for |
| --- | --- |
| Next.js (App Router), React, TypeScript | The app |
| Tailwind CSS | Styling |
| Framer Motion | Scroll effects, dragging, springs |
| Canvas 2D | The dot portrait |
| Lucide | Icons |
| Fontsource | Bricolage Grotesque and Instrument Sans |

## Project structure

```
app/
  data.ts        Text for projects, jobs, skills, awards, hobbies and links
  page.tsx       Page sections and headings
  particles.tsx  Dot portrait
  toys.tsx       The four playable demos
  layout.tsx     Fonts, page title and description
  globals.css    Colours and base styles
public/
  raksha-cutout.webp   Portrait with the background removed
```

## Editing content

Most text is in `app/data.ts`. Headings and the intro are in `app/page.tsx`. Colours are under `@theme` in `app/globals.css`.

To change the photo, replace `public/raksha-cutout.webp` with another image that has a transparent background.

Each project's GitHub button points to your profile URL plus the project name in lowercase, so the repository names need to match.

## Deploy

Push to GitHub, then import the repository at [vercel.com/new](https://vercel.com/new). Vercel detects Next.js, so no extra configuration is needed.
