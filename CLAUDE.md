# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev     # Next.js dev server on http://localhost:3000
npm run build   # production build (also type-checks; use to catch build errors)
npm run lint    # eslint (flat config in eslint.config.mjs)
```

There is no test runner configured. Multiple lockfiles exist (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`); the README uses npm.

## Architecture

Next.js 15 App Router + React 19 + TypeScript + Tailwind v4, all under `src/` (no `app/` at the repo root).

- `src/app/` — routes: home, `about`, `articles`, `plant-care`, `plant-matcher`, `details/[plant]`, and REST handlers at `api/plants` and `api/plants/[id]`.
- `src/components/<feature>/` — one folder per feature (header, nav, articles, care, questionnaire, gallery, etc.), each with its own component files and a co-located CSS file. Several folders expose an `index.ts` barrel. Pass children between component tags rather than as a prop (a past build error was fixed this way).
- `src/data/` — static content (plants, articles, care tips, about copy) imported directly by pages. This is currently the real data source.
- `src/types/` — shared types for the static data (`plant`, `article`, `care`).
- `src/lib/plants.ts` and the `api/plants` routes are **stubs** returning empty/undefined values; the intent is to back them with a database later.
- `src/components/questionnaire/` drives the plant-matcher page: `questions.tsx` defines the questions, `recommendations.ts` and `helpers.ts` map answers to plants.

### Styling

Mixed approach: plain per-feature `.css` files imported by components, a CSS module for the questionnaire (`questionnaire.module.css`), and global styles in `src/app/globals.css`. `src/css.d.ts` provides CSS typings.

### Auth and My Plants (stubbed)

`next-auth` (v5 beta) is configured in `src/auth.ts` with a hard-coded `user` / `pa55word` credentials stub. Saved plants live in an in-memory store in `src/lib/my-plants.ts`, and server actions are in `src/app/actions.ts`. See the project notes below for status.

### Dependencies not yet wired up

`@vercel/blob` is installed with `src/components/gallery/` (upload form and image grid) as the likely consumer, but it is parked. The README documents a Prisma + Vercel Postgres setup (`DATABASE_URL`, `DIRECT_URL`, client generated to `src/generated/prisma/`), but Prisma is not in `package.json` and there is no schema yet. Treat that section of the README as planned, not current.

## Project notes

Product vision, build status and open decisions live in `memory/` and are imported here so every session sees them. Update those files as work progresses.

@memory/project-vision.md
@memory/project-build-status.md
@memory/project-pending-decisions.md
