---
name: project-pending-decisions
description: "Open decisions and next steps for the houseplant app (real auth, Prisma, reminders, gallery, privacy)"
metadata:
  node_type: memory
  type: project
  originSessionId: ff5271fc-7a7d-4d15-9f7c-e8b93d5c3c70
  modified: 2026-11-29T14:58:33.720Z
---

Stubbed on purpose until the user specs a full implementation plan (as of 2026-11-30):

- **Real login:** swap the user/pa55word stub for Google sign-in via next-auth. Needs a User store (and an adapter) once a DB exists.
- **Database:** user wants Prisma eventually (Vercel Postgres; README documents `DATABASE_URL` / `DIRECT_URL`, client to `src/generated/prisma/`). Not installed yet. Replace `src/lib/my-plants.ts` internals when adopted.
- **Reminders:** currently `console.log` only. Open: channel (email via Resend or similar is the easy path), scheduler (Vercel Cron), consent and unsubscribe.
- **Gallery:** parked. User uploads would bring moderation and storage costs.
- **Privacy:** before public launch, add a privacy note and an account-delete option (stores Google identities and emails).
- **Dictionary polish:** make plant detail pages richer (care summary, light, water, toxicity, size); catalogue stays stubbed in `src/data/`.
- **Immediate next steps:** click-test the signed-in flow in a browser, style the new UI, decide whether to commit.

**How to apply:** ask the user to spec these before implementing; don't build real versions unprompted. See [[project-build-status]] and [[project-vision]].
