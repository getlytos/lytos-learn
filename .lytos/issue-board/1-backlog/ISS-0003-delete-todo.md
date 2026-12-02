---
id: ISS-0003
title: "Add DELETE /todos/:id — remove a todo"
type: feat
priority: P1-high
effort: S
skill: code-structure
status: 1-backlog
branch: "feat/ISS-0003-delete-todo"
depends: []
created: 2026-04-17
---

# ISS-0003 — Add DELETE /todos/:id — remove a todo

## What to do

Add an endpoint that deletes a todo by ID. `DELETE /todos/1` should remove the todo from the store.

## Definition of done

- [ ] DELETE /todos/:id removes the todo — verify: auto
- [ ] Returns 404 if the todo doesn't exist — verify: auto
- [ ] Returns 204 (no content) on success — verify: auto
- [ ] Tests pass — verify: auto
