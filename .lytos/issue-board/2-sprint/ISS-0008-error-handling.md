---
id: ISS-0008
title: "Centralize error handling — consistent error format"
type: refactor
priority: P1-high
effort: M
skill: code-structure
status: 2-sprint
branch: "refactor/ISS-0008-error-handling"
depends: [ISS-0007]
created: 2026-04-17
---

# ISS-0008 — Centralize error handling

## What to do

All errors should follow the same format: `{ "error": "message", "status": 400 }`. Extract error handling into a helper function.

## Definition of done

- [ ] Error response helper function created — verify: auto
- [ ] All endpoints use the helper — verify: auto
- [ ] 400, 404, and 500 errors are consistent — verify: auto
- [ ] Tests updated — verify: auto
