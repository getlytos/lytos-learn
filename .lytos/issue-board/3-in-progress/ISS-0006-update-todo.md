---
id: ISS-0006
title: "Add PUT /todos/:id — update todo title"
type: feat
priority: P1-high
effort: S
skill: code-structure
status: 3-in-progress
branch: "feat/ISS-0006-update-todo"
depends: []
created: 2026-04-16
---

# ISS-0006 — Add PUT /todos/:id — update todo title

## What to do

Add an endpoint to update a todo's title. `PUT /todos/1` with `{ "title": "New title" }` should update the todo.

## Definition of done

- [x] PUT /todos/:id updates the title — verify: auto
- [x] Returns 404 if the todo doesn't exist — verify: auto
- [ ] Returns 400 if title is missing — verify: auto
- [ ] Tests pass — verify: auto
