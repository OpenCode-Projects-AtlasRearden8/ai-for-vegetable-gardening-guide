#!/usr/bin/env node

"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const DEFAULT_ROOT = path.resolve(__dirname, "..");

const MIME_TYPES = Object.freeze({
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
});

function resolveRequestPath(root, requestPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(requestPath.split("?")[0]);
  } catch {
    return null;
  }

  if (decoded.includes("\0")) {
    return null;
  }

  const relative = decoded.replace(/^\/+/, "");
  const candidate = path.resolve(root, relative);

  if (candidate !== root && !candidate.startsWith(`${root}${path.sep}`)) {
    return null;
  }

  let resolved = candidate;
  try {
    const stats = fs.statSync(resolved);
    if (stats.isDirectory()) {
      resolved = path.join(resolved, "index.html");
    }
  } catch {
    return null;
  }

  try {
    const stats = fs.statSync(resolved);
    return stats.isFile() ? resolved : null;
  } catch {
    return null;
  }
}

function contentTypeFor(filePath) {
  return MIME_TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream";
}

function createServer(root = DEFAULT_ROOT) {
  const safeRoot = path.resolve(root);

  return http.createServer((request, response) => {
    if (request.method !== "GET" && request.method !== "HEAD") {
      response.writeHead(405, { "Content-Type": "text/plain; charset=utf-8", Allow: "GET, HEAD" });
      response.end("Method not allowed\n");
      return;
    }

    const filePath = resolveRequestPath(safeRoot, request.url || "/");

    if (!filePath) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found. Start at /site/index.html\n");
      return;
    }

    fs.readFile(filePath, (error, content) => {
      if (error) {
        response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Could not read that file.\n");
        return;
      }

      response.writeHead(200, {
        "Content-Type": contentTypeFor(filePath),
        "Cache-Control": "no-cache"
      });

      if (request.method === "HEAD") {
        response.end();
        return;
      }

      response.end(content);
    });
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 8000);
  const server = createServer();

  server.listen(port, "127.0.0.1", () => {
    process.stdout.write(`The First Bed is running at http://127.0.0.1:${port}/site/index.html\n`);
    process.stdout.write("Press Ctrl+C to stop.\n");
  });
}

module.exports = {
  createServer,
  contentTypeFor,
  resolveRequestPath
};
