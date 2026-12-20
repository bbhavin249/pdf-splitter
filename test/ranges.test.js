// Unit tests for the pure range-parsing logic in index.html.
// Run with: node --test   (no dependencies; Node 18+)
//
// The functions under test live between the RANGE PARSING markers in
// index.html so the shipped page stays a single self-contained file.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const start = html.indexOf("/* === RANGE PARSING");
const end = html.indexOf("/* === END RANGE PARSING === */");
assert.ok(start !== -1 && end > start, "range parsing markers not found in index.html");
const code = html.slice(html.indexOf("\n", start) + 1, end);
const { parseRanges, parseExtract, chunkPages } = new Function(
  code + "\nreturn { parseRanges, parseExtract, chunkPages };"
)();

test("parseRanges: mixed ranges and single pages", () => {
  assert.deepEqual(parseRanges("1-3, 5, 8-10", 10), [[1, 2, 3], [5], [8, 9, 10]]);
});

test("parseRanges: whitespace and trailing comma tolerated", () => {
  assert.deepEqual(parseRanges(" 2 - 4 , 7 ,", 10), [[2, 3, 4], [7]]);
});

test("parseRanges: rejects out-of-bounds, reversed, and garbage input", () => {
  assert.throws(() => parseRanges("9-11", 10), /does not exist/);
  assert.throws(() => parseRanges("5-2", 10), /invalid/);
  assert.throws(() => parseRanges("abc", 10), /not a page or range/);
  assert.throws(() => parseRanges("", 10), /at least one/);
  assert.throws(() => parseRanges("0", 10), /invalid/);
});

test("parseExtract: one output per page, ranges expand", () => {
  assert.deepEqual(parseExtract("2, 5, 9", 10), [[2], [5], [9]]);
  assert.deepEqual(parseExtract("2-4", 10), [[2], [3], [4]]);
});

test("chunkPages: every N pages, last chunk may be short", () => {
  assert.deepEqual(chunkPages(10, 3), [[1, 2, 3], [4, 5, 6], [7, 8, 9], [10]]);
  assert.deepEqual(chunkPages(4, 1), [[1], [2], [3], [4]]);
  assert.deepEqual(chunkPages(4, 10), [[1, 2, 3, 4]]);
  assert.throws(() => chunkPages(10, 0), /whole number/);
});
