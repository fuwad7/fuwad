# FUAD HASAN® — Personal Engineering HQ

A monochrome editorial personal website, software engineering portfolio, Backend Engineer's Lab, and Engineering Journal for **Fuad Hasan** (`fuwad.pages.dev`).

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 + CSS custom property design tokens (`src/styles/tokens.css`)
- **Motion:** Motion for React (`motion/react`) with `prefers-reduced-motion` support
- **Routing:** React Router (`react-router-dom`)
- **Icons & Code:** Lucide React & `prism-react-renderer` (monochrome theme + slashed zeros)

## Central Configuration

All personal, educational, project, journal, and Backend Lab content is data-driven under `src/data/`:

- `src/data/profile.ts` — Name, contact email, GitHub/LinkedIn URLs, portrait path (`VITE_PORTRAIT_URL`), and site URL.
- `src/data/experience.ts` — Career timeline (with eTCS primary development distinguished from eTDS QA/testing, and a2i internship).
- `src/data/projects.ts` — Public-safe project summaries and case study details.
- `src/data/backendLab.ts` — Engineering notes, educational mock API endpoints, and code snippets.
- `src/data/journal.ts` — Engineering Journal articles and draft outlines.
- `src/data/beyondCode.ts` — Sports, competitive gaming, anime, and verified cricket honors.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Lint

```bash
npm run build
npm run lint
```

## Deploying to Cloudflare Pages (`fuwad.pages.dev`)

1. Push this repository to GitHub (`fuwad7`).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select the repository.
3. Configure the build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Optional environment variables (see `.env.example`):
   - `VITE_SITE_URL=https://fuwad.pages.dev`
   - `VITE_GITHUB_URL=https://github.com/fuwad7`
   - `VITE_LINKEDIN_URL=<your-linkedin-url>`
   - `VITE_PORTRAIT_URL=/portrait.webp` (if adding a portrait image into `public/`)
5. SPA routing fallback is pre-configured via `public/_redirects` (`/* /index.html 200`), so direct navigation to `/lab`, `/journal/:slug`, and `/projects/:slug` works cleanly on Cloudflare Pages.
