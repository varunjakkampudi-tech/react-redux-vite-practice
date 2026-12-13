import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

test("the sample todo alert exists before an asynchronous failure", async () => {
    const vite = await createServer({
        server: { middlewareMode: true, ws: false },
        appType: "custom",
    });

    try {
        const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
        const html = renderToStaticMarkup(createElement(App));
        assert.match(html, /<p role="status">Loading sample todo\.\.\.<\/p>/);
        assert.match(html, /<div role="alert"><\/div>/);
    } finally {
        await vite.close();
    }
});
