import test from "node:test";
import assert from "node:assert/strict";

import { compareRows, getRow, getSeries, listRows, normalizeBore, normalizeSeriesId } from "../src/dimensions.js";
import { OBSERVED_AT_UTC, SERIES } from "../src/models.js";

test("publishes both official rows with fixed provenance and immutable data", () => {
  assert.equal(OBSERVED_AT_UTC, "2026-12-24T02:06:20Z");
  assert.deepEqual(SERIES.map((series) => [series.id, series.rows.length]), [["standard", 8], ["blowthrough", 6]]);
  assert.equal(SERIES[0].sourceUrl, "https://www.shconque.com/a/p-621523480");
  assert.equal(SERIES[1].sourceUrl, "https://www.shconque.com/a/p-621523484");
  assert.ok(Object.isFrozen(SERIES));
  assert.ok(SERIES.every((series) => Object.isFrozen(series) && Object.isFrozen(series.rows) && series.rows.every(Object.isFrozen)));
});

test("keeps the official standard-series values verbatim", () => {
  const rows = SERIES[0].rows.map(({ bore, imperial, b1B2DinMm, b1B2AnsiMm, b2Mm, hMm, mDoubleStarMm }) => [bore, imperial, b1B2DinMm, b1B2AnsiMm, b2Mm, hMm, mDoubleStarMm]);
  assert.deepEqual(rows, [
    ["ND150", "6\"", 166, 155, 360, 480, 340],
    ["ND200", "8\"", 211, 205, 450, 520, 350],
    ["ND250", "10\"", 270, 255, 500, 640, 390],
    ["ND300", "12\"", 320, 306, 600, 710, 475],
    ["ND350", "14\"", 355, 350, 750, 760, 545],
    ["ND400", "16\"", 408, 400, 800, 810, 610],
    ["ND500", "20\"", 498, 450, 970, 860, 675],
    ["ND700", "28\"", 700, 680, 1140, 1380, 880],
  ]);
});

test("keeps the official blow-through values verbatim", () => {
  const rows = SERIES[1].rows.map((row) => [row.bore, row.imperial, row.phiAMm, row.phiUMm, row.fMm, row.nMm, row.pMm, row.rMm, row.hMm, row.jMm, row.kMm, row.lMm, row.weightKg]);
  assert.deepEqual(rows, [
    ["ND300", "12\"", 318, 100, 107, 225, 280, 18, 560, 340, 410, 585, 340],
    ["ND350", "14\"", 360, 125, 108, 245, 330, 23, 620, 385, 425, 585, 565],
    ["ND400", "16\"", 410, 150, 177, 315, 375, 23, 715, 415, 490, 600, 686],
    ["ND500", "20\"", 516, 175, 180, 500, 505, 28, 810, 490, 605, 690, 1042],
    ["ND600", "24\"", 610, 200, 190, 655, 540, 30, 955, 556, 670, 810, 1786],
    ["ND700", "28\"", 710, 250, 261, 735, 675, 33, 1200, 710, 875, 960, 3050],
  ]);
});

test("flags the standard ND700 table-only scope mismatch instead of silently dropping it", () => {
  const { row } = getRow("standard", "ND700");
  assert.match(row.tableNote, /规格表.*ND500/);
  assert.equal(getRow("standard", "ND300").row.tableNote, undefined);
});

test("does not expose the ambiguous kg columns from the standard-series table", () => {
  assert.deepEqual(SERIES[0].columns.map((column) => column.label), ["B1/B2 (DIN)", "B1/B2 (ANSI)", "B2", "H", "M**"]);
  assert.ok(SERIES[0].sourcingNotes.some((note) => note.includes("C (kg)")));
  assert.equal("cKg" in SERIES[0].rows[0], false);
});

test("normalizes series aliases and bore spellings", () => {
  assert.equal(normalizeSeriesId(" std "), "standard");
  assert.equal(normalizeSeriesId("blow-through"), "blowthrough");
  assert.equal(normalizeSeriesId("BLOW THROUGH"), "blowthrough");
  assert.equal(normalizeBore("nd-300"), "ND300");
  assert.equal(normalizeBore(500), "ND500");
  assert.throws(() => getSeries("unknown"), /Unknown series/);
  assert.throws(() => normalizeBore("DN300A"), /must look like/);
});

test("rejects a bore that exists only in the other series", () => {
  assert.throws(() => getRow("blowthrough", "ND150"), /does not list ND150/);
  assert.throws(() => getRow("standard", "ND600"), /does not list ND600/);
});

test("lists all rows or filters by series and bore", () => {
  assert.equal(listRows().reduce((count, group) => count + group.rows.length, 0), 14);
  assert.deepEqual(listRows("standard", "nd-300").map((group) => group.rows.map((row) => row.bore)), [["ND300"]]);
  assert.deepEqual(listRows("blowthrough", "150").map((group) => group.rows.length), [0]);
});

test("computes target-minus-source deltas for every published column in the same series", () => {
  const standard = compareRows("standard", "ND300", "ND400");
  assert.deepEqual(standard.deltas, { b1B2DinMm: 88, b1B2AnsiMm: 94, b2Mm: 200, hMm: 100, mDoubleStarMm: 135 });
  const reverse = compareRows("standard", "ND400", "ND300");
  assert.deepEqual(reverse.deltas, { b1B2DinMm: -88, b1B2AnsiMm: -94, b2Mm: -200, hMm: -100, mDoubleStarMm: -135 });
  const blowthrough = compareRows("blowthrough", "ND300", "ND700");
  assert.deepEqual(blowthrough.deltas, { phiAMm: 392, phiUMm: 150, fMm: 154, nMm: 510, pMm: 395, rMm: 15, hMm: 640, jMm: 370, kMm: 465, lMm: 375, weightKg: 2710 });
});
