import assert from "node:assert/strict";
import test from "node:test";
import { requestDemoProfile, requestDemoSession } from "./demoAuth.js";

test("only a successful login with a nonempty token starts a demo session", async () => {
    const token = await requestDemoSession("fixture@example.test", "fixture-only", async (url, options) => {
        assert.equal(url, "http://localhost:8000/auth");
        assert.equal(options.method, "POST");
        assert.equal(options.cache, "no-store");
        assert.deepEqual(JSON.parse(options.body), { email: "fixture@example.test", password: "fixture-only" });
        return { ok: true, json: async () => ({ token: "synthetic-demo-token" }) };
    });
    assert.equal(token, "synthetic-demo-token");

    let parsed = false;
    await assert.rejects(requestDemoSession("", "", async () => ({
        ok: false, json: async () => { parsed = true; return { token: "rejected-fixture" }; },
    })), /rejected/);
    assert.equal(parsed, false);
    await assert.rejects(
        requestDemoSession("", "", async () => ({ ok: true, json: async () => ({ token: " " }) })),
        /did not return a session/,
    );
});

test("profile request requires a session and never returns the raw profile", async () => {
    let called = false;
    await assert.rejects(requestDemoProfile("", async () => { called = true; }), /No demo session/);
    assert.equal(called, false);

    const result = await requestDemoProfile("synthetic-demo-token", async (url, options) => {
        assert.equal(url, "http://localhost:8000/profile");
        assert.equal(options.cache, "no-store");
        assert.equal(options.headers.Authorization, "Bearer synthetic-demo-token");
        return { ok: true, json: async () => ({ displayName: "Synthetic person" }) };
    });
    assert.equal(result, undefined);
    await assert.rejects(requestDemoProfile("synthetic-demo-token", async () => ({ ok: false })), /rejected/);
});
