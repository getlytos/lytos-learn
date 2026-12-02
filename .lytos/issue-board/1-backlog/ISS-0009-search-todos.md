---
id: ISS-0009
title: "Add search — GET /todos?q=keyword"
type: feat
priority: P2-normal
effort: S
skill: code-structure
status: 1-backlog
branch: "feat/ISS-0009-search-todos"
depends: [ISS-0004]
created: 2026-04-17
---

# ISS-0009 — Add search — GET /todos?q=keyword

## What to do

Add a `q` query parameter to search todos by title. `GET /todos?q=lytos` returns todos whose title contains "lytos" (case-insensitive).

## Definition of done

- [ ] GET /todos?q=keyword filters by title (case-insensitive) — verify: auto
- [ ] Works combined with ?done filter — verify: auto
- [ ] Returns empty array if no match — verify: auto
- [ ] Tests pass — verify: auto
