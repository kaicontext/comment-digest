import { test } from "node:test";
import assert from "node:assert/strict";
import { quote } from "../src/quote.js";
import { selectComments } from "../src/select.js";
import { buildDigest } from "../src/digest.js";

const c = (text, createdAt) => ({ text, createdAt });

test("quote marks every line", () => {
  assert.equal(quote("first\nsecond\n"), "> first\n> second");
});

test("newest comments are picked first", () => {
  const picked = selectComments([c("old", 1), c("new", 2)], 100);
  assert.deepEqual(picked.map((x) => x.text), ["new", "old"]);
});

test("a comment that exactly fits is kept", () => {
  assert.equal(selectComments([c("hello", 1)], 8).length, 1);
  assert.equal(selectComments([c("hello", 1)], 7).length, 0);
});

test("a comment that does not fit is skipped, smaller ones still go in", () => {
  const picked = selectComments([c("x".repeat(50), 2), c("ok", 1)], 20);
  assert.deepEqual(picked.map((x) => x.text), ["ok"]);
});

test("the digest stays under the limit", () => {
  const comments = Array.from({ length: 30 }, (_, i) => c(`comment ${i}`, i));
  assert.ok(buildDigest("Roadmap", comments, 200).length <= 200);
});

test("the digest stays under the limit when comments have several lines", () => {
  const steps = Array.from({ length: 10 }, (_, i) => `step ${i}`).join("\n");
  const comments = Array.from({ length: 10 }, (_, i) => c(steps, i));
  const { length } = buildDigest("Roadmap", comments, 200);
  assert.ok(length <= 200, `digest is ${length} characters, limit is 200`);
});
