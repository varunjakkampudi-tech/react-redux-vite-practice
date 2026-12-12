import assert from "node:assert/strict";
import { test } from "node:test";
import { localCounterReducer } from "./localCounterReducer.js";

test("local counter applies the same two directions from its independent initial value", () => {
    const changes = ["increment", "decrement", "decrement"];
    const counts = [];
    const result = changes.reduce((count, type) => {
        const next = localCounterReducer(count, { type });
        counts.push(next);
        return next;
    }, 0);
    assert.deepEqual(counts, [1, 0, -1]);
    assert.equal(localCounterReducer(result, { type: "unhandled" }), -1);
});
