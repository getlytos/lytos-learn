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

- [ ] GET /todos?q=keyword filters by title (case-insensitive)
- [ ] Works combined with ?done filter
- [ ] Returns empty array if no match
- [ ] Tests pass
