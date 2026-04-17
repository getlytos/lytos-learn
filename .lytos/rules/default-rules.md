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
