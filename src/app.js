import { compareRows, getRow, normalizeBore } from "./dimensions.js";
import { OBSERVED_AT_UTC, SERIES } from "./models.js";

const $ = (selector) => document.querySelector(selector);
const seriesSelect = $("#series-select");
const boreSelect = $("#bore-select");
const fromSelect = $("#compare-from");
const toSelect = $("#compare-to");

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function signed(value) {
  return value > 0 ? `+${value}` : String(value);
}

function fillSelect(select, rows, preferred) {
  select.replaceChildren(...rows.map((row) => new Option(`${row.bore} · ${row.imperial}`, row.bore)));
  if (preferred && rows.some((row) => row.bore === preferred)) select.value = preferred;
}

function populateSeries() {
  seriesSelect.replaceChildren(...SERIES.map((series) => new Option(series.name, series.id)));
}

function resetSeriesControls(seriesId, preferred = {}) {
  const series = SERIES.find((item) => item.id === seriesId);
  const first = preferred.bore || series.rows[0].bore;
  const compareFrom = preferred.from || series.rows[0].bore;
  const compareTo = preferred.to || series.rows[Math.min(1, series.rows.length - 1)].bore;
  fillSelect(boreSelect, series.rows, first);
  fillSelect(fromSelect, series.rows, compareFrom);
  fillSelect(toSelect, series.rows, compareTo);
}

function appendSource(container, series) {
  container.replaceChildren(
    document.createTextNode(`取值日期 2026-12-24（快照 ${OBSERVED_AT_UTC}）。官网公开来源：`),
  );
  const product = node("a", "", "产品尺寸页 ↗");
  product.href = series.sourceUrl;
  product.target = "_blank";
  product.rel = "noopener noreferrer";
  const separator = document.createTextNode(" · ");
  const drawing = node("a", "", "官方外形尺寸图 ↗");
  drawing.href = series.drawingUrl;
  drawing.target = "_blank";
  drawing.rel = "noopener noreferrer";
  container.append(product, separator, drawing);
}

function renderRecord() {
  const { series, row } = getRow(seriesSelect.value, boreSelect.value);
  $("#record-title").textContent = `${series.name} · ${row.bore} · ${row.imperial}`;
  $("#record-echo").textContent = `${series.columns.length} 个公开字段 · 官网原标签`;
  const grid = $("#record-metrics");
  grid.replaceChildren();
  for (const column of series.columns) {
    const card = node("article", "metric-card");
    card.append(node("span", "", column.label), node("strong", "", String(row[column.key])), node("small", "", column.unit));
    grid.append(card);
  }
  const note = $("#record-note");
  note.hidden = !row.tableNote;
  note.textContent = row.tableNote || "";
  appendSource($("#record-source"), series);
}

function renderComparison() {
  const { series, from, to, deltas } = compareRows(seriesSelect.value, fromSelect.value, toSelect.value);
  const output = $("#compare-output");
  const headline = node("p", "compare-headline", `${series.name}：${from.bore} → ${to.bore}（目标减起始）`);
  const grid = node("div", "delta-grid");
  for (const column of series.columns) {
    const value = deltas[column.key];
    const cell = node("div", value === 0 ? "delta-cell is-zero" : "delta-cell");
    cell.append(node("span", "", column.label), node("strong", "", `${signed(value)} ${column.unit}`), node("small", "", value === 0 ? "两行相同" : value > 0 ? "目标更大" : "目标更小"));
    grid.append(cell);
  }
  output.replaceChildren(headline, grid);
}

function renderTable() {
  const series = SERIES.find((item) => item.id === seriesSelect.value);
  const headRow = $("#dimensions-head");
  headRow.replaceChildren();
  for (const label of ["口径", "英制", ...series.columns.map((column) => `${column.label}${column.unit === "mm" ? " / mm" : column.unit === "kg" ? " / kg" : ""}`)]) {
    const th = node("th", "", label);
    th.scope = "col";
    headRow.append(th);
  }
  const body = $("#dimensions-body");
  body.replaceChildren();
  for (const row of series.rows) {
    const tr = node("tr");
    const th = node("th", "", row.bore);
    th.scope = "row";
    tr.append(th, node("td", "", row.imperial), ...series.columns.map((column) => node("td", "", String(row[column.key]))));
    body.append(tr);
  }
  $("#table-intro").textContent = `${series.pageTitle}。横向滚动可查看全部 ${series.columns.length} 个公开字段。`;
  const source = $("#table-source");
  appendSource(source, series);
  if (series.id === "standard") source.append(document.createTextNode(" 同页还有四个释义不够明确的尾列，未纳入本表。"));
}

function syncQuery() {
  if (!window.location.protocol.startsWith("http")) return;
  const query = new URLSearchParams({ s: seriesSelect.value, bore: boreSelect.value, from: fromSelect.value, to: toSelect.value });
  window.history.replaceState(null, "", `?${query.toString()}${window.location.hash}`);
}

function renderAll(sync = true) {
  renderRecord();
  renderComparison();
  renderTable();
  if (sync) syncQuery();
}

function validChoice(rows, value) {
  try {
    const bore = normalizeBore(value);
    return rows.some((row) => row.bore === bore) ? bore : undefined;
  } catch {
    return undefined;
  }
}

function loadQuery() {
  const query = new URLSearchParams(window.location.search);
  const wantedSeries = SERIES.find((series) => series.id === query.get("s")) || SERIES[0];
  seriesSelect.value = wantedSeries.id;
  resetSeriesControls(wantedSeries.id, {
    bore: validChoice(wantedSeries.rows, query.get("bore")),
    from: validChoice(wantedSeries.rows, query.get("from")),
    to: validChoice(wantedSeries.rows, query.get("to")),
  });
}

populateSeries();
loadQuery();
seriesSelect.addEventListener("change", () => {
  resetSeriesControls(seriesSelect.value);
  renderAll();
});
boreSelect.addEventListener("change", () => renderAll());
fromSelect.addEventListener("change", () => renderAll());
toSelect.addEventListener("change", () => renderAll());
renderAll(false);
