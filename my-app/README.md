# Next.js Starter Blueprint

A modern Next.js App Router starter configured for TypeScript, Tailwind CSS, and minimal client-side JavaScript.

## What this blueprint includes

- App Router structure with `app/layout.tsx` and `app/page.tsx`
- Small client-component boundaries for interactive UI only
- Accessible responsive navigation with desktop and mobile menu behavior
- Strict TypeScript settings and Next.js linting
- Clean component organization under `components/`
- Lightweight reusable utilities under `lib/`
- Tailwind CSS v4 configuration via `postcss.config.mjs`

## Scripts

```bash
npm install
npm run dev
npm run build
npm run start
npm run lint
npm run type-check
npm run check
```

## Recommended workflow

1. `npm install`
2. `npm run dev`
3. Use `npm run lint` and `npm run type-check` before commits
4. Run `npm run build` before deployment

## Project structure

- `app/` — app routes and root layout
- `components/` — reusable UI and layout components
- `lib/` — lightweight helpers and utilities
- `tsconfig.json` — strict compiler settings
- `eslint.config.mjs` — lint rules optimized for Next.js
- `postcss.config.mjs` — Tailwind CSS plugin configuration

## Blueprint notes

- Keep component boundaries small: render static content on the server and hydrate only interactive pieces.
- Use `app/error.tsx`, `app/loading.tsx`, and `app/not-found.tsx` for App Router resilience.
- Avoid unused dependencies and duplicate files to keep the starter clean.

## Extend this starter

- Add route-specific pages in `app/`
- Add shared UI primitives in `components/ui`
- Add data fetching or CMS integration in server components

---

This starter is intended to be a reusable base for future Next.js projects.
