/**
 * Todo API — a minimal Express-free HTTP server.
 *
 * Zero dependencies. Uses Node.js built-in http module.
 * This is the starting point for the Lytos tutorial.
 */

import { createServer } from "http";

const PORT = process.env.PORT || 3000;

/** In-memory todo store */
const todos = [
  { id: 1, title: "Learn Lytos", done: false },
  { id: 2, title: "Run lyt board", done: false },
];

let nextId = 3;

/** Parse JSON body from request */
function parseBody(req) {
  return new Promise((resolve) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => {
      try {
        resolve(JSON.parse(data));
      } catch {
        resolve(null);
      }
    });
  });
}

/** Send JSON response */
function json(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

/** Route handler */
async function handler(req, res) {
  const { method, url } = req;

  // GET /todos — list all todos
  if (method === "GET" && url === "/todos") {
    return json(res, 200, todos);
  }

  // POST /todos — create a todo
  if (method === "POST" && url === "/todos") {
    const body = await parseBody(req);
    if (!body || !body.title) {
      return json(res, 400, { error: "title is required" });
    }
    const todo = { id: nextId++, title: body.title, done: false };
    todos.push(todo);
    return json(res, 201, todo);
  }

  // 404
  json(res, 404, { error: "not found" });
}

const server = createServer(handler);
server.listen(PORT, () => {
  console.log(`Todo API running on http://localhost:${PORT}`);
});

export { handler, todos };
