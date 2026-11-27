"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");

const { createServer, contentTypeFor, resolveRequestPath } = require("../tools/serve");

const root = path.resolve(__dirname, "..");

test("resolveRequestPath serves files and directory indexes", () => {
  const index = resolveRequestPath(root, "/site/index.html");
  assert.ok(index);
  assert.equal(path.relative(root, index), path.join("site", "index.html"));

  const directory = resolveRequestPath(root, "/site");
  assert.ok(directory);
  assert.equal(path.basename(directory), "index.html");

  assert.equal(resolveRequestPath(root, "/does-not-exist.html"), null);
});

test("resolveRequestPath blocks path traversal", () => {
  assert.equal(resolveRequestPath(root, "/../package.json"), null);
  assert.equal(resolveRequestPath(root, "/%2e%2e/package.json"), null);
  assert.equal(resolveRequestPath(root, "/site/%00/index.html"), null);
});

test("content types cover the site assets", () => {
  assert.match(contentTypeFor("index.html"), /text\/html/);
  assert.match(contentTypeFor("styles.css"), /text\/css/);
  assert.match(contentTypeFor("README.md"), /text\/markdown/);
  assert.match(contentTypeFor("app.js"), /javascript/);
  assert.equal(contentTypeFor("photo.png"), "image/png");
});

test("server returns the home page, supports HEAD, and returns 404 for missing files", async () => {
  const server = createServer(root);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));

  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const response = await fetch(`${base}/site/index.html`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type"), /text\/html/);
    const text = await response.text();
    assert.match(text, /The First Bed/);

    const head = await fetch(`${base}/site/index.html`, { method: "HEAD" });
    assert.equal(head.status, 200);
    assert.equal((await head.text()).length, 0);

    const missing = await fetch(`${base}/nope.html`);
    assert.equal(missing.status, 404);

    const notAllowed = await fetch(`${base}/site/index.html`, { method: "POST" });
    assert.equal(notAllowed.status, 405);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test("the site index and stylesheet exist on disk", () => {
  assert.ok(fs.existsSync(path.join(root, "site", "index.html")));
  assert.ok(fs.existsSync(path.join(root, "site", "assets", "styles.css")));
});
