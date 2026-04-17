# Architecture — lytos-learn-todo-api

## Structure

```
src/
├── server.js       # HTTP server + route handler + in-memory store
└── server.test.js  # Basic tests using Node.js test runner
```

## Decisions

- **No framework** — uses Node.js built-in `http` module. This keeps the project accessible to anyone regardless of their framework preferences.
- **In-memory store** — todos are stored in a plain array. No database. This is a learning project, not a production API.
- **ES modules** — uses `import/export`, not CommonJS `require`. Modern Node.js convention.
