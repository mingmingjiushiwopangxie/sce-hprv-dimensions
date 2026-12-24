import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { run } from "../src/cli.js";

function invoke(args) {
  const stdout = [];
  const stderr = [];
  const exitCode = run(args, { stdout: { write: (chunk) => stdout.push(chunk) }, stderr: { write: (chunk) => stderr.push(chunk) } });
  return { exitCode, stdout: stdout.join(""), stderr: stderr.join("") };
}

test("help and version are available and package version stays aligned", () => {
  const help = invoke(["--help"]);
  assert.equal(help.exitCode, 0);
  assert.match(help.stdout, /hprv-dim show <series> <bore>/);
  const version = invoke(["--version"]);
  assert.equal(version.exitCode, 0);
  assert.equal(version.stdout.trim(), JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version);
});

test("list JSON exposes both official series, columns and rows", () => {
  const data = JSON.parse(invoke(["list", "--json"]).stdout);
  assert.equal(data.tool, "sce-hprv-dimensions");
  assert.equal(data.observedAtUtc, "2026-12-24T02:06:20Z");
  assert.deepEqual(data.series.map((series) => [series.id, series.rows.length, series.columns.length]), [["standard", 8, 5], ["blowthrough", 6, 11]]);
  assert.equal(data.series[0].sourceUrl, "https://www.shconque.com/a/p-621523480");
  assert.match(data.scope, /not a fit, selection, performance, pricing/);
});

test("list filters by series and bore and keeps labels verbatim", () => {
  const data = JSON.parse(invoke(["list", "--series", "std", "--bore", "300", "--json"]).stdout);
  assert.equal(data.series.length, 1);
  assert.deepEqual(data.series[0].rows.map((row) => row.bore), ["ND300"]);
  const plain = invoke(["list", "--series", "blowthrough", "--bore", "ND300"]).stdout;
  assert.match(plain, /φA=318 mm/);
  assert.match(plain, /重量=340 kg/);
});

test("show plain and JSON output identify raw labels, source and row caveat", () => {
  const plain = invoke(["show", "standard", "ND700"]);
  assert.equal(plain.exitCode, 0);
  assert.match(plain.stdout, /M\*\*: 880 mm/);
  assert.match(plain.stdout, /尺寸表列出 ND700/);
  assert.match(plain.stdout, /Final drawings govern/);
  const data = JSON.parse(invoke(["show", "blowthrough", "nd-400", "--json"]).stdout);
  assert.equal(data.series.rows[0].bore, "ND400");
  assert.equal(data.series.rows[0].weightKg, 686);
});

test("compare provides signed target-minus-source text and JSON", () => {
  const plain = invoke(["compare", "standard", "ND400", "ND300"]);
  assert.equal(plain.exitCode, 0);
  assert.match(plain.stdout, /B2: -200 mm/);
  assert.match(plain.stdout, /to minus from/);
  const data = JSON.parse(invoke(["compare", "blowthrough", "ND300", "ND400", "--json"]).stdout);
  assert.deepEqual(data.deltas, { phiAMm: 92, phiUMm: 50, fMm: 70, nMm: 90, pMm: 95, rMm: 5, hMm: 155, jMm: 75, kMm: 80, lMm: 15, weightKg: 346 });
  assert.equal(data.deltaDefinition, "to minus from");
});

test("invalid commands, options, arguments and cross-series requests exit 2", () => {
  for (const args of [["unknown"], ["list", "extra"], ["list", "--wat"], ["list", "--series"], ["show", "standard"], ["show", "standard", "ND999"], ["show", "blowthrough", "ND150"], ["compare", "standard", "ND300"], ["compare", "blowthrough", "ND300", "ND150"], ["show", "standard", "ND300", "--bore", "ND300"]]) {
    const result = invoke(args);
    assert.equal(result.exitCode, 2, args.join(" "));
    assert.match(result.stderr, /^Error:/);
    assert.equal(result.stdout, "");
  }
});

test("no arguments prints help and succeeds", () => {
  const result = invoke([]);
  assert.equal(result.exitCode, 0);
  assert.match(result.stdout, /Usage:/);
});
