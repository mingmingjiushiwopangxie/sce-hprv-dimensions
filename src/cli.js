import { compareRows, getRow, listRows, normalizeBore } from "./dimensions.js";
import { OBSERVED_AT_UTC, SERIES } from "./models.js";

export const VERSION = "1.0.0";

const SCOPE = "Public dimensional reference only: raw published labels and values, plus same-series numeric deltas. It is not a fit, selection, performance, pricing or installation-approval tool. Final drawings govern.";

const HELP = `sce-hprv-dimensions ${VERSION}

Usage:
  hprv-dim list [--series <id>] [--bore <bore>] [--json]
  hprv-dim show <series> <bore> [--json]
  hprv-dim compare <series> <fromBore> <toBore> [--json]
  hprv-dim --help
  hprv-dim --version

Series: standard, blowthrough
Bores:  ND150 ... ND700, depending on series

Examples:
  hprv-dim list
  hprv-dim show standard ND300
  hprv-dim show blowthrough 500 --json
  hprv-dim compare standard ND300 ND400

Values are copied from the official public pages. Labels such as B1/B2 (DIN)
and M** remain verbatim and are not reinterpreted. Deltas mean target minus source.
`;

function line(stream, text = "") {
  stream.write(`${text}\n`);
}

function fail(io, message) {
  line(io.stderr, `Error: ${message}`);
  line(io.stderr, "Run hprv-dim --help for usage.");
  return 2;
}

function signed(value) {
  return value >= 0 ? `+${value}` : String(value);
}

function parse(argv) {
  const positional = [];
  const options = {};
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--json") options.json = true;
    else if (arg === "--series" || arg === "--bore") {
      if (index + 1 >= argv.length || argv[index + 1].startsWith("-")) throw new TypeError(`${arg} needs a value.`);
      options[arg.slice(2)] = argv[index + 1];
      index += 1;
    } else if (arg.startsWith("-")) throw new TypeError(`unknown option: ${arg}`);
    else positional.push(arg);
  }
  return { positional, options };
}

function seriesJson(series, rows) {
  return {
    id: series.id,
    name: series.name,
    englishName: series.englishName,
    pageTitle: series.pageTitle,
    sourceUrl: series.sourceUrl,
    drawingUrl: series.drawingUrl,
    columns: series.columns,
    sourcingNotes: series.sourcingNotes,
    rows,
  };
}

function writeList(positionals, options, io) {
  if (positionals.length) return fail(io, "list does not take positional arguments.");
  const result = listRows(options.series, options.bore);
  if (options.bore !== undefined) normalizeBore(options.bore);
  if (options.json) {
    line(io.stdout, JSON.stringify({ tool: "sce-hprv-dimensions", version: VERSION, observedAtUtc: OBSERVED_AT_UTC, scope: SCOPE, series: result.map(({ series, rows }) => seriesJson(series, rows)) }, null, 2));
    return 0;
  }
  line(io.stdout, "SCE 3.5 bar high-pressure rotary valve — published dimension rows");
  for (const { series, rows } of result) {
    line(io.stdout);
    line(io.stdout, `[${series.id}] ${series.name} — ${series.pageTitle}`);
    line(io.stdout, `Source: ${series.sourceUrl}`);
    if (!rows.length) line(io.stdout, "  No row for the requested bore.");
    for (const row of rows) {
      const values = series.columns.map((column) => `${column.label}=${row[column.key]} ${column.unit}`).join(" | ");
      line(io.stdout, `  ${row.bore} ${row.imperial.padEnd(4)} | ${values}`);
      if (row.tableNote) line(io.stdout, `    Note: ${row.tableNote}`);
    }
    for (const note of series.sourcingNotes) line(io.stdout, `  Sourcing: ${note}`);
  }
  line(io.stdout);
  line(io.stdout, `Observed ${OBSERVED_AT_UTC}. ${SCOPE}`);
  return 0;
}

function writeShow(positionals, json, io) {
  if (positionals.length !== 2) return fail(io, "show requires exactly: series bore.");
  let found;
  try {
    found = getRow(positionals[0], positionals[1]);
  } catch (error) {
    return fail(io, error.message);
  }
  const { series, row } = found;
  if (json) {
    line(io.stdout, JSON.stringify({ tool: "sce-hprv-dimensions", version: VERSION, observedAtUtc: OBSERVED_AT_UTC, scope: SCOPE, series: seriesJson(series, [row]) }, null, 2));
    return 0;
  }
  line(io.stdout, `${series.name} — ${row.bore} (${row.imperial})`);
  line(io.stdout, `Source: ${series.sourceUrl}`);
  line(io.stdout, `Drawing: ${series.drawingUrl}`);
  for (const column of series.columns) line(io.stdout, `${column.label}: ${row[column.key]} ${column.unit}`);
  if (row.tableNote) line(io.stdout, `Note: ${row.tableNote}`);
  for (const note of series.sourcingNotes) line(io.stdout, `Sourcing: ${note}`);
  line(io.stdout, "Published labels and values only. Final drawings govern.");
  return 0;
}

function writeCompare(positionals, json, io) {
  if (positionals.length !== 3) return fail(io, "compare requires exactly: series fromBore toBore.");
  let comparison;
  try {
    comparison = compareRows(...positionals);
  } catch (error) {
    return fail(io, error.message);
  }
  const { series, from, to, deltas } = comparison;
  if (json) {
    line(io.stdout, JSON.stringify({ tool: "sce-hprv-dimensions", version: VERSION, observedAtUtc: OBSERVED_AT_UTC, scope: SCOPE, seriesId: series.id, from: from.bore, to: to.bore, deltas, deltaDefinition: "to minus from", columns: series.columns }, null, 2));
    return 0;
  }
  line(io.stdout, `${series.name}: ${from.bore} -> ${to.bore} (to minus from)`);
  for (const column of series.columns) line(io.stdout, `${column.label}: ${signed(deltas[column.key])} ${column.unit}`);
  line(io.stdout, "Numeric deltas between published columns only. They are not fit or selection advice; final drawings govern.");
  return 0;
}

export function run(argv, io = { stdout: process.stdout, stderr: process.stderr }) {
  if (argv.length === 0 || argv[0] === "--help" || argv[0] === "-h") {
    line(io.stdout, HELP);
    return 0;
  }
  if (argv.length === 1 && (argv[0] === "--version" || argv[0] === "-v")) {
    line(io.stdout, VERSION);
    return 0;
  }
  let parsed;
  try {
    parsed = parse(argv);
  } catch (error) {
    return fail(io, error.message);
  }
  const [command, ...rest] = parsed.positional;
  try {
    switch (command) {
      case "list":
        if (Object.keys(parsed.options).some((key) => !["json", "series", "bore"].includes(key))) return fail(io, "list accepts only --series, --bore and --json.");
        return writeList(rest, parsed.options, io);
      case "show":
        if (parsed.options.series || parsed.options.bore) return fail(io, "show takes series and bore as positional arguments.");
        return writeShow(rest, Boolean(parsed.options.json), io);
      case "compare":
        if (parsed.options.series || parsed.options.bore) return fail(io, "compare takes series and both bores as positional arguments.");
        return writeCompare(rest, Boolean(parsed.options.json), io);
      default:
        return fail(io, `unknown command: ${command}`);
    }
  } catch (error) {
    return fail(io, error.message);
  }
}

export const SERIES_COUNT = SERIES.length;
