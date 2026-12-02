---
id: ISS-0004
title: "Add filtering — GET /todos?done=true"
type: feat
priority: P2-normal
effort: S
skill: code-structure
status: 1-backlog
branch: "feat/ISS-0004-filter-todos"
depends: [ISS-0002]
created: 2026-04-17
---

# ISS-0004 — Add filtering — GET /todos?done=true

## What to do

Add query parameter support to GET /todos. `GET /todos?done=true` returns only completed todos. `GET /todos?done=false` returns only pending ones. No parameter returns all todos (current behavior).

## Definition of done

- [ ] GET /todos?done=true returns only completed todos — verify: auto
- [ ] GET /todos?done=false returns only pending todos — verify: auto
- [ ] GET /todos (no param) still returns all todos — verify: auto
- [ ] Tests pass — verify: auto
