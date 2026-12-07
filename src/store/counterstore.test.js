import assert from "node:assert/strict";
import test from "node:test";
import { decrement, increment } from "./counterSlice.js";
import { store } from "./counterstore.js";

test("the configured Redux store updates the counter through its slice actions", () => {
  assert.equal(store.getState().counter.count, 0);

  store.dispatch(increment());
  store.dispatch(increment());
  assert.equal(store.getState().counter.count, 2);

  store.dispatch(decrement());
  assert.equal(store.getState().counter.count, 1);
});
