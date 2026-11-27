"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const docsDir = path.join(root, "docs");
const siteDir = path.join(root, "site");

function read(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

function words(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

function isExternal(target) {
  if (!target || target.startsWith("#")) {
    return true;
  }
  if (target.startsWith("//")) {
    return true;
  }
  return /^[a-z][a-z0-9+.-]*:/i.test(target);
}

function localTargets(text, kind) {
  const targets = [];
  if (kind === "markdown") {
    const regex = /\[[^\]]*\]\(([^)]+)\)/g;
    let match;
    while ((match = regex.exec(text))) {
      targets.push(match[1].trim());
    }
  } else {
    const regex = /(?:href|src)\s*=\s*"([^"]+)"/gi;
    let match;
    while ((match = regex.exec(text))) {
      targets.push(match[1].trim());
    }
  }
  return targets;
}

function checkLocalLinks(file, kind) {
  const text = fs.readFileSync(file, "utf8");
  for (const raw of localTargets(text, kind)) {
    if (isExternal(raw)) {
      continue;
    }
    const clean = raw.split("#")[0].split("?")[0];
    if (!clean) {
      continue;
    }
    let decoded;
    try {
      decoded = decodeURIComponent(clean);
    } catch {
      decoded = clean;
    }
    const resolved = decoded.startsWith("/")
      ? path.join(root, decoded)
      : path.resolve(path.dirname(file), decoded);
    assert.ok(
      fs.existsSync(resolved),
      `Broken local link in ${path.relative(root, file)}: ${raw} -> ${resolved}`
    );
  }
}

const chapterFiles = fs
  .readdirSync(docsDir)
  .filter((name) => /^\d{2}-.+\.md$/.test(name))
  .sort();

test("the quality gate has a BUILD verdict and specific labels", () => {
  const idea = read("idea.md");
  for (const label of ["Problem:", "Who:", "Today:", "Alternatives:", "Why this wins:"]) {
    assert.match(idea, new RegExp(`^${label} `, "m"), `idea.md is missing ${label}`);
  }
  assert.match(idea, /^VERDICT: BUILD$/m);
});

test("there are at least three substantial chapters, each 3000+ words", () => {
  assert.ok(chapterFiles.length >= 3, "expected at least three chapter files");
  for (const name of chapterFiles) {
    const text = fs.readFileSync(path.join(docsDir, name), "utf8");
    const count = words(text);
    assert.ok(count >= 3000, `${name} has only ${count} words`);
  }
});

test("every Markdown and HTML local link resolves", () => {
  const markdownFiles = [
    "README.md",
    "STATUS.md",
    "idea.md",
    ...chapterFiles.map((name) => path.join("docs", name)),
    "docs/index.md",
    "docs/references.md"
  ];

  for (const file of markdownFiles) {
    checkLocalLinks(path.join(root, file), "markdown");
  }

  const htmlFiles = walk(siteDir).filter((file) => file.endsWith(".html"));
  for (const file of htmlFiles) {
    checkLocalLinks(file, "html");
  }
});

test("README has a Usage section with copy-paste commands and credit", () => {
  const readme = read("README.md");
  assert.match(readme, /^## Usage$/m);
  assert.match(readme, /npm test/);
  assert.match(readme, /npm start/);
  assert.match(readme, /node tools\/frost-date\.js/);
  assert.match(readme, /http:\/\/127\.0\.0\.1:8000\/site\/index\.html/);
  assert.match(readme, /Asdale Dynamics, LLC/);
  assert.match(readme, /MIT License/);
});

test("LICENSE is MIT with the exact copyright line", () => {
  const license = read("LICENSE");
  assert.match(license, /^MIT License$/m);
  assert.ok(
    license.split(/\r?\n/).includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE is missing the exact copyright line"
  );
});

test("printable tools exist and contain their expected sections", () => {
  const css = read("site/assets/styles.css");
  assert.match(css, /@media print/);

  const calendar = read("site/printables/planting-calendar.html");
  assert.match(calendar, /class="printable"/);
  assert.match(calendar, /Spring crops/);
  assert.match(calendar, /Fall crops/);
  assert.match(calendar, /Succession plan/);

  const journal = read("site/printables/journal-pages.html");
  assert.match(journal, /class="printable"/);
  assert.match(journal, /Weekly observation/);
  assert.match(journal, /Plant profile/);
  assert.match(journal, /Harvest log/);
  assert.match(journal, /Pest and disease log/);
  assert.match(journal, /Season review/);

  const myths = read("site/printables/myth-check.html");
  assert.match(myths, /class="printable"/);
  assert.match(myths, /Myth-Check Worksheet/);
  assert.match(myths, /Blank myth-check card/);
  assert.match(myths, /Source log/);
});

test("the site has the expected navigation and credit", () => {
  const pages = [
    "site/index.html",
    "site/start-here.html",
    "site/frost-dates.html",
    "site/bed-planning.html",
    "site/crop-rotation.html",
    "site/pests.html",
    "site/ai-verification.html",
    "site/journal.html",
    "site/printables.html",
    "site/sources.html"
  ];

  for (const page of pages) {
    const html = read(page);
    assert.match(html, /Asdale Dynamics, LLC/);
    assert.match(html, /href="assets\/styles\.css"/);
    assert.match(html, /<main id="main">/);
  }

  const index = read("site/index.html");
  for (const page of pages.slice(1)) {
    assert.match(index, new RegExp(page.replace("site/", "").replace(".html", "")));
  }
});

test("no stubs, TODO markers, or placeholder content", () => {
  const files = [
    "README.md",
    "STATUS.md",
    "idea.md",
    ...chapterFiles.map((name) => path.join("docs", name)),
    "docs/index.md",
    "docs/references.md",
    ...walk(siteDir)
      .filter((file) => /\.(html|css)$/.test(file))
      .map((file) => path.relative(root, file))
  ];

  for (const file of files) {
    const text = read(file);
    assert.doesNotMatch(text, /\bTODO\b|\bTBD\b|lorem ipsum/i, `${file} contains a stub marker`);
  }
});

test("no workflow files and no obvious secrets", () => {
  assert.equal(fs.existsSync(path.join(root, ".github", "workflows")), false);
  assert.equal(fs.existsSync(path.join(root, ".env")), false);

  const files = [
    "README.md",
    "STATUS.md",
    "package.json",
    ...chapterFiles.map((name) => path.join("docs", name)),
    "docs/index.md",
    "docs/references.md",
    ...walk(siteDir).map((file) => path.relative(root, file)),
    ...walk(path.join(root, "tools")).map((file) => path.relative(root, file))
  ];

  for (const file of files) {
    const text = read(file);
    assert.doesNotMatch(text, /sk-[A-Za-z0-9]{20,}/, `${file} looks like it contains a secret`);
  }
});

test("package scripts are offline-friendly", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.scripts.test, "node --test");
  assert.equal(pkg.scripts.start, "node tools/serve.js");
  assert.equal(pkg.license, "MIT");
});
