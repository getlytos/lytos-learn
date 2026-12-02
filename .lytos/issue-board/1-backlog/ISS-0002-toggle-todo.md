---
id: ISS-0002
title: "Add PATCH /todos/:id — toggle a todo done/undone"
type: feat
priority: P1-high
effort: S
skill: code-structure
status: 1-backlog
branch: "feat/ISS-0002-toggle-todo"
depends: []
created: 2026-04-17
---

# ISS-0002 — Add PATCH /todos/:id — toggle a todo done/undone

## What to do

Add an endpoint that toggles the `done` field of a todo. `PATCH /todos/1` should flip `done` from `false` to `true` (or vice versa).

## Definition of done

- [ ] PATCH /todos/:id toggles the `done` field — verify: auto
- [ ] Returns 404 if the todo doesn't exist — verify: auto
- [ ] Returns the updated todo as JSON — verify: auto
- [ ] Tests pass — verify: auto
