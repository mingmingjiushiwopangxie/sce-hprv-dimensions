import { SERIES } from "./models.js";

function compact(value) {
  return String(value).trim().toLowerCase().replace(/[\s_-]+/g, "");
}

export function normalizeSeriesId(input) {
  if (typeof input !== "string" || !input.trim()) {
    throw new TypeError("Series id must be a non-empty string.");
  }
  const wanted = compact(input);
  const series = SERIES.find((item) => compact(item.id) === wanted || item.aliases.some((alias) => compact(alias) === wanted));
  if (!series) {
    throw new RangeError(`Unknown series "${input}". Use one of: ${SERIES.map((item) => item.id).join(", ")}.`);
  }
  return series.id;
}

export function normalizeBore(input) {
  if (typeof input !== "string" && typeof input !== "number") {
    throw new TypeError("Bore must be a string or number.");
  }
  const compacted = String(input).trim().toUpperCase().replace(/[\s_-]+/g, "");
  const match = /^(?:ND)?(\d+)$/.exec(compacted);
  if (!match) {
    throw new TypeError(`Bore "${input}" must look like ND300 or 300.`);
  }
  return `ND${match[1]}`;
}

export function getSeries(seriesId) {
  const id = normalizeSeriesId(seriesId);
  return SERIES.find((item) => item.id === id);
}

export function getRow(seriesId, bore) {
  const series = getSeries(seriesId);
  const normalizedBore = normalizeBore(bore);
  const row = series.rows.find((item) => item.bore === normalizedBore);
  if (!row) {
    throw new RangeError(`Series ${series.id} does not list ${normalizedBore}. Available: ${series.rows.map((item) => item.bore).join(", ")}.`);
  }
  return { series, row };
}

export function listRows(seriesId, bore) {
  const series = seriesId === undefined ? SERIES : [getSeries(seriesId)];
  if (bore === undefined) return series.map((item) => ({ series: item, rows: item.rows }));
  const normalizedBore = normalizeBore(bore);
  return series.map((item) => ({ series: item, rows: item.rows.filter((row) => row.bore === normalizedBore) }));
}

export function compareRows(seriesId, fromBore, toBore) {
  const from = getRow(seriesId, fromBore);
  const to = getRow(seriesId, toBore);
  return {
    series: from.series,
    from: from.row,
    to: to.row,
    deltas: Object.fromEntries(from.series.columns.map((column) => [column.key, to.row[column.key] - from.row[column.key]])),
  };
}
