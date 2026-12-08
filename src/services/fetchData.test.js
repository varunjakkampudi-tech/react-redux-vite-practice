import assert from "node:assert/strict";
import test from "node:test";
import { fetchData } from "./fetchData.js";

const url = "https://example.invalid/todos/1";
const todo = { userId: 7, id: 1, title: "Sample todo", completed: false };

test("returns a valid todo and passes the abort signal to the request", async () => {
    const { signal } = new AbortController();
    const request = async (requestedUrl, options) => {
        assert.equal(requestedUrl, url);
        assert.equal(options.signal, signal);
        return Response.json(todo);
    };
    assert.deepEqual(await fetchData(url, { signal, request }), todo);
});

test("rejects a non-success response before trying to parse it", async () => {
    const request = async () => new Response("not JSON", { status: 503 });
    await assert.rejects(fetchData(url, { request }), /503/);
});

test("rejects unexpected and invalid JSON", async () => {
    for (const data of [{ ...todo, userId: undefined }, null, []]) {
        await assert.rejects(fetchData(url, { request: async () => Response.json(data) }),
            /Unexpected todo response/);
    }
    await assert.rejects(fetchData(url, {
        request: async () => new Response("not JSON"),
    }), SyntaxError);
});

test("propagates a network failure for the UI to handle", async () => {
    const offline = new TypeError("Network unavailable");
    const request = async () => { throw offline; };
    await assert.rejects(fetchData(url, { request }), (error) => error === offline);
});
