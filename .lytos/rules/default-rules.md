# Rules — Tutorial Project

*Simplified rules for the learning project. In a real project, these would be more comprehensive.*

---

## Code

| Rule | Detail |
|------|--------|
| Maximum file size | 200 lines |
| Maximum function size | 30 lines |
| No dependencies | Use only Node.js built-in modules |
| No hardcoded values | Use constants for ports, limits, etc. |

## Tests

| Rule | Detail |
|------|--------|
| Tests for every new feature | Every new endpoint needs a test |
| Tests must pass before closing | `npm test` must succeed |

## Git

| Rule | Detail |
|------|--------|
| Branch per issue | `type/ISS-XXXX-slug` |
| No push to main | Everything through a branch |

## The CLI Is the Interface

Every issue transition goes through the CLI, never through a hand edit. Editing a `status:` field or moving a fiche with `git mv` skips the command that keeps the file, the branch and the board in step, and the board ends up wrong.

| Command | When to use it |
|---------|----------------|
| `npx lyt show [ISS-XXXX]` | Read the real state of the board, or of one issue |
| `npx lyt start ISS-XXXX` | Begin work: moves the issue, creates the branch, regenerates the board |
| `npx lyt move ISS-XXXX <stage>` | Any other transition, for example to `4-review` |
| `npx lyt close ISS-XXXX` | Move a validated issue to `5-done` |
| `npx lyt lint` | Check the `.lytos/` structure |

If a transition has no command, tell the human instead of editing the files.
