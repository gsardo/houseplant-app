---
name: project-vision
description: Product vision and tiers for the houseplant hobby app (public dictionary + optional accounts + reminders)
metadata:
  node_type: memory
  type: project
  originSessionId: ff5271fc-7a7d-4d15-9f7c-e8b93d5c3c70
  modified: 2026-11-29T14:58:25.248Z
---

Houseplant is a hobby app. Vision (set 2026-11-30): a public plant dictionary that is informative for both anonymous and logged-in users, plus an optional account layer (eventually Google sign-in) where users add plants they own to a "My Plants" favourites list, and later opt in to watering reminders.

Explicitly NOT goals: personalised care advice, troubleshooting/diagnosis. Plant data may stay stubbed. Community/social/marketplace features are out of scope for now. The gallery upload components (`src/components/gallery/`) are parked.

**Why:** the user wants a lightweight app; the dictionary is the free value, accounts only add a saved list and reminders.

**How to apply:** don't propose care-advice or diagnosis features. Keep the data model small: `User`, `Plant` (dictionary, static in `src/data/`), `UserPlant`, later `Reminder`. See [[project-build-status]] and [[project-pending-decisions]].
