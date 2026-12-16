# Shubham Aghera — 3D Portfolio
React + Vite + TypeScript + Tailwind v4 + React Three Fiber + Drei + GSAP + Motion.

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run typecheck
    npm run build      # outputs dist/
    npm run preview

## Edit content
Everything is in `src/data/portfolio.ts`: email, GitHub/LinkedIn URLs, project repo/demo links, stats placeholders, journey.

## Contact form
Without config it opens the visitor's email app (mailto). For real sending, create a Formspree (or similar) form and set `VITE_FORM_ENDPOINT` (see `.env.example`; on Vercel add it under Settings → Environment Variables).

## Deploy to Vercel
1. Push to GitHub. 2. vercel.com → Add New Project → import the repo (Vite is auto-detected; build `npm run build`, output `dist`). 3. Deploy. Or: `npm i -g vercel && vercel --prod`.
