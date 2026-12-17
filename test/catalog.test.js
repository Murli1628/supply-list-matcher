import { test } from "node:test";
import assert from "node:assert/strict";
import { CATALOG, parseQty, topCandidates, bySku, tokens } from "../functions/_lib/catalog.js";

test("catalogue uses fictional SMP- SKUs only", () => {
  for (const p of CATALOG) assert.match(p.sku, /^SMP-\d{4}$/);
  assert.equal(new Set(CATALOG.map(p => p.sku)).size, CATALOG.length, "SKUs are unique");
});

test("bySku finds a product and returns null otherwise", () => {
  assert.equal(bySku("SMP-1001").sku, "SMP-1001");
  assert.equal(bySku("NOPE"), null);
});

test("tokens normalises case, synonyms and sizes", () => {
  assert.deepEqual(tokens("Gloves MED"), ["glove", "medium"]);
  assert.ok(tokens("3.5 x 10 pouches").includes("3.5x10"));
});

test("parseQty reads the quantity ordered", () => {
  assert.equal(parseQty("2x saliva ejectors"), 2);
  assert.equal(parseQty("3 boxes nitrile gloves medium"), 3);
  assert.equal(parseQty("nitrile gloves large - 10 bx"), 10);
  assert.equal(parseQty("prophy paste mint 2 bags"), 2);
});

test("parseQty returns null when no quantity is stated", () => {
  assert.equal(parseQty("nitrile gloves medium"), null);
  assert.equal(parseQty("composite A2"), null);
});

test("parseQty rejects out-of-range quantities", () => {
  assert.equal(parseQty("gloves x 0"), null);
});

test("topCandidates shortlists at most n products, best first", () => {
  const c = topCandidates("nitrile gloves medium", 3);
  assert.ok(c.length >= 1 && c.length <= 3);
  assert.equal(c[0].sku, "SMP-1002");
  for (let i = 1; i < c.length; i++) assert.ok(c[i - 1].score >= c[i].score);
});

test("topCandidates returns nothing for non-product lines", () => {
  assert.deepEqual(topCandidates("please and thank you"), []);
  assert.deepEqual(topCandidates("   "), []);
});

test("variant words alone never identify a product", () => {
  assert.deepEqual(topCandidates("blue"), []);
});
