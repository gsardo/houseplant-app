---
name: project-build-status
description: "What has been built so far in the houseplant app (stubbed auth, mocked My Plants) and what is verified"
metadata:
  node_type: memory
  type: project
  originSessionId: ff5271fc-7a7d-4d15-9f7c-e8b93d5c3c70
  modified: 2026-11-29T14:58:29.829Z
---

State as of 2026-11-30 (all uncommitted on `main`, plus a `CLAUDE.md` at repo root):

- **Auth stub:** `src/auth.ts` uses next-auth v5 Credentials with hard-coded `user` / `pa55word`, JWT sessions, `session.user.id` typed in `src/types/next-auth.d.ts`. Login page `src/app/login/page.tsx`; handler `src/app/api/auth/[...nextauth]/route.ts`. `AUTH_SECRET` lives in gitignored `.env.local` (must be recreated on other machines).
- **Mock data layer:** `src/lib/my-plants.ts` is an in-memory store (on `globalThis`, resets on restart) with get/add/remove/isIn/setWateringReminder. Type in `src/types/user-plant.ts`. These functions are the seam to replace with Prisma later.
- **Server actions:** `src/app/actions.ts` (login, logout, add/remove plant, toggle watering reminder).
- **UI:** `FavouriteButton` on plant detail pages, protected `/my-plants` page, Nav shows Sign in / Sign out and a My Plants link when signed in (layout passes `isSignedIn`).
- **Reminder stub:** `toggleWateringReminder` only flips a flag and `console.log`s `[reminder stub] ...`.
- **Verified:** lint, tsc and `next build` pass; logged-out `/my-plants` redirects to `/login`; detail page shows the sign-in prompt. **Not verified:** the signed-in flow in a browser. New UI is unstyled.
- Prisma deliberately NOT installed (README's Prisma section is planned, not current).

See [[project-vision]] and [[project-pending-decisions]].
