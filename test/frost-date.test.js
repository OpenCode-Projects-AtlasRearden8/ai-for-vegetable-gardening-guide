"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { execFileSync, spawnSync } = require("node:child_process");

const {
  addDays,
  calculatePlan,
  formatDate,
  formatPlan,
  getCrop,
  listCrops,
  parseISODate
} = require("../tools/frost-date");

const toolPath = path.join(__dirname, "..", "tools", "frost-date.js");

test("parseISODate accepts real dates and rejects impossible ones", () => {
  assert.equal(formatDate(parseISODate("2026-05-10")), "2026-05-10");
  assert.equal(formatDate(parseISODate("2024-02-29")), "2024-02-29");
  assert.throws(() => parseISODate("2023-02-29"), /not a real calendar date/);
  assert.throws(() => parseISODate("May 10, 2026"), /YYYY-MM-DD/);
  assert.throws(() => parseISODate("2026-13-01"), /not a real calendar date/);
});

test("addDays handles month, year, and leap-day boundaries", () => {
  assert.equal(formatDate(addDays(parseISODate("2024-02-28"), 1)), "2024-02-29");
  assert.equal(formatDate(addDays(parseISODate("2024-02-28"), 2)), "2024-03-01");
  assert.equal(formatDate(addDays(parseISODate("2026-12-31"), 1)), "2027-01-01");
  assert.equal(formatDate(addDays(parseISODate("2026-03-01"), -1)), "2026-02-28");
});

test("tomato uses a warm-season spring window after the last frost", () => {
  const plan = calculatePlan("tomato", "2026-05-10");
  assert.equal(plan.kind, "warm");
  assert.deepEqual(plan.spring, { start: "2026-05-17", end: "2026-05-31" });
  assert.equal(plan.fall, null);
  assert.equal(plan.family, "Solanaceae (nightshade)");
});

test("lettuce uses both spring and fall windows when a first frost is supplied", () => {
  const plan = calculatePlan("lettuce", "2026-05-10", "2026-10-05");
  assert.equal(plan.kind, "cool");
  assert.deepEqual(plan.spring, { start: "2026-03-29", end: "2026-04-26" });
  assert.deepEqual(plan.fall, { start: "2026-07-13", end: "2026-08-10" });
});

test("crop aliases and listing work", () => {
  assert.equal(getCrop("tomatoes").key, "tomato");
  assert.equal(getCrop("Peppers").key, "pepper");
  const keys = listCrops().map((crop) => crop.key);
  assert.ok(keys.includes("tomato"));
  assert.ok(keys.includes("lettuce"));
  assert.ok(keys.includes("kale"));
});

test("bad crop names and reversed frost dates throw useful errors", () => {
  assert.throws(() => getCrop("banana"), /Unknown crop/);
  assert.throws(
    () => calculatePlan("tomato", "2026-05-10", "2026-04-01"),
    /first fall frost must be after/
  );
});

test("formatPlan includes a verification reminder", () => {
  const text = formatPlan(calculatePlan("kale", "2026-05-10", "2026-10-05"));
  assert.match(text, /Kale/);
  assert.match(text, /Fall window/);
  assert.match(text, /probability, not a promise/);
});

test("CLI prints a planting window", () => {
  const output = execFileSync(
    process.execPath,
    [toolPath, "--last-frost", "2026-05-10", "--crop", "tomato"],
    { encoding: "utf8" }
  );
  assert.match(output, /Tomato/);
  assert.match(output, /2026-05-17 to 2026-05-31/);
  assert.match(output, /Verify/);
});

test("CLI lists crops", () => {
  const output = execFileSync(process.execPath, [toolPath, "--list"], {
    encoding: "utf8"
  });
  assert.match(output, /Supported crops/);
  assert.match(output, /tomato/);
  assert.match(output, /lettuce/);
});

test("CLI exits nonzero on invalid input", () => {
  const result = spawnSync(
    process.execPath,
    [toolPath, "--last-frost", "not-a-date", "--crop", "tomato"],
    { encoding: "utf8" }
  );
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Error:/);
});
