---
id: ISS-0010
title: "Persist todos to a JSON file instead of memory"
type: feat
priority: P3-low
effort: M
skill: code-structure
status: 0-icebox
branch: "feat/ISS-0010-persistence"
depends: [ISS-0008]
created: 2026-04-17
---

# ISS-0010 — Persist todos to a JSON file

## What to do

Replace the in-memory array with a `todos.json` file. Todos survive server restarts. Read on startup, write on every change.

## Definition of done

- [ ] Todos saved to `data/todos.json` — verify: auto
- [ ] Server reads from file on startup — verify: auto
- [ ] Creates file if it doesn't exist — verify: auto
- [ ] Tests pass with file-based store — verify: auto
