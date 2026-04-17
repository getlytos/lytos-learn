/**
 * Basic tests for the todo API.
 * Uses Node.js built-in test runner (no dependencies).
 */

import { describe, it } from "node:test";
import assert from "node:assert";
import { todos } from "./server.js";

describe("Todo store", () => {
  it("has initial todos", () => {
    assert.ok(todos.length >= 2);
    assert.strictEqual(todos[0].title, "Learn Lytos");
  });

  it("todos have required fields", () => {
    for (const todo of todos) {
      assert.ok(todo.id);
      assert.ok(todo.title);
      assert.strictEqual(typeof todo.done, "boolean");
    }
  });
});
