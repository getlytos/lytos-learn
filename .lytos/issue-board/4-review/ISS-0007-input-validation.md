---
id: ISS-0007
title: "Add input validation — reject empty titles and enforce max length"
type: feat
priority: P1-high
effort: S
skill: code-structure
skills_aux: [security]
status: 4-review
branch: "feat/ISS-0007-input-validation"
depends: [ISS-0006]
created: 2026-04-15
---

# ISS-0007 — Add input validation

## What to do

Validate input on POST and PUT endpoints. Reject empty titles and titles longer than 200 characters.

## Definition of done

- [x] POST /todos rejects empty title with 400 — verify: auto
- [x] POST /todos rejects title > 200 chars with 400 — verify: auto
- [x] PUT /todos/:id applies same validation — verify: auto
- [x] Error messages are clear — verify: auto
- [x] Tests pass — verify: auto
