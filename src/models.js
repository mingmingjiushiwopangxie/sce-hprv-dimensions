export const OBSERVED_AT_UTC = "2026-12-24T02:06:20Z";

export const SOURCE_URLS = Object.freeze({
  standard: "https://www.shconque.com/a/p-621523480",
  standardDrawing: "https://www.shconque.com/img/fix-20261102/d2-69fcb158d070c8b8.png",
  blowthrough: "https://www.shconque.com/a/p-621523484",
  blowthroughDrawing: "https://www.shconque.com/img/blow-through-rotary-valve-2.png",
});

const STANDARD_COLUMNS = Object.freeze([
  Object.freeze({ key: "b1B2DinMm", label: "B1/B2 (DIN)", unit: "mm" }),
  Object.freeze({ key: "b1B2AnsiMm", label: "B1/B2 (ANSI)", unit: "mm" }),
  Object.freeze({ key: "b2Mm", label: "B2", unit: "mm" }),
  Object.freeze({ key: "hMm", label: "H", unit: "mm" }),
  Object.freeze({ key: "mDoubleStarMm", label: "M**", unit: "mm" }),
]);

const STANDARD_ROWS = [
  ["ND150", "6\"", 166, 155, 360, 480, 340],
  ["ND200", "8\"", 211, 205, 450, 520, 350],
  ["ND250", "10\"", 270, 255, 500, 640, 390],
  ["ND300", "12\"", 320, 306, 600, 710, 475],
  ["ND350", "14\"", 355, 350, 750, 760, 545],
  ["ND400", "16\"", 408, 400, 800, 810, 610],
  ["ND500", "20\"", 498, 450, 970, 860, 675],
  ["ND700", "28\"", 700, 680, 1140, 1380, 880],
];

const BLOWTHROUGH_COLUMNS = Object.freeze([
  Object.freeze({ key: "phiAMm", label: "φA", unit: "mm" }),
  Object.freeze({ key: "phiUMm", label: "φU", unit: "mm" }),
  Object.freeze({ key: "fMm", label: "F", unit: "mm" }),
  Object.freeze({ key: "nMm", label: "N", unit: "mm" }),
  Object.freeze({ key: "pMm", label: "P", unit: "mm" }),
  Object.freeze({ key: "rMm", label: "R", unit: "mm" }),
  Object.freeze({ key: "hMm", label: "H", unit: "mm" }),
  Object.freeze({ key: "jMm", label: "J", unit: "mm" }),
  Object.freeze({ key: "kMm", label: "K", unit: "mm" }),
  Object.freeze({ key: "lMm", label: "L", unit: "mm" }),
  Object.freeze({ key: "weightKg", label: "重量", unit: "kg" }),
]);

const BLOWTHROUGH_ROWS = [
  ["ND300", "12\"", 318, 100, 107, 225, 280, 18, 560, 340, 410, 585, 340],
  ["ND350", "14\"", 360, 125, 108, 245, 330, 23, 620, 385, 425, 585, 565],
  ["ND400", "16\"", 410, 150, 177, 315, 375, 23, 715, 415, 490, 600, 686],
  ["ND500", "20\"", 516, 175, 180, 500, 505, 28, 810, 490, 605, 690, 1042],
  ["ND600", "24\"", 610, 200, 190, 655, 540, 30, 955, 556, 670, 810, 1786],
  ["ND700", "28\"", 710, 250, 261, 735, 675, 33, 1200, 710, 875, 960, 3050],
];

function makeRows(columns, rows, notes = {}) {
  return Object.freeze(rows.map(([bore, imperial, ...values]) => Object.freeze({
    bore,
    imperial,
    ...Object.fromEntries(columns.map((column, index) => [column.key, values[index]])),
    ...(notes[bore] ? { tableNote: notes[bore] } : {}),
  })));
}

export const SERIES = Object.freeze([
  Object.freeze({
    id: "standard",
    aliases: Object.freeze(["std", "hprv"]),
    name: "高压旋转阀 3.5 bar",
    englishName: "High-pressure rotary valve 3.5 bar",
    pageTitle: "高压旋转阀 3.5bar ND150~ND500",
    sourceUrl: SOURCE_URLS.standard,
    drawingUrl: SOURCE_URLS.standardDrawing,
    columns: STANDARD_COLUMNS,
    rows: makeRows(STANDARD_COLUMNS, STANDARD_ROWS, {
      ND700: "尺寸表列出 ND700；同页规格表的公称口径只列到 ND500。",
    }),
    sourcingNotes: Object.freeze([
      "B1、B2、H、M 等字母在官网页尺寸图中出现；M** 保留官网表头的双星号。",
      "同页尺寸表另有 C (kg)、F (kg)、AL (kg)、SS (kg) 四列，但其表头与图中字母含义存在歧义，本工具不解释、不用于计算或比较。",
      "官方规格段落列出的公称口径止于 ND500；ND700 仅作为尺寸表明列行保留，并附提示。",
    ]),
  }),
  Object.freeze({
    id: "blowthrough",
    aliases: Object.freeze(["blow-through", "blow through"]),
    name: "高压底吹式旋转阀 3.5 bar",
    englishName: "High-pressure blow-through rotary valve 3.5 bar",
    pageTitle: "高压底吹式旋转阀 3.5bar ND300~ND700",
    sourceUrl: SOURCE_URLS.blowthrough,
    drawingUrl: SOURCE_URLS.blowthroughDrawing,
    columns: BLOWTHROUGH_COLUMNS,
    rows: makeRows(BLOWTHROUGH_COLUMNS, BLOWTHROUGH_ROWS),
    sourcingNotes: Object.freeze([
      "列名、口径与数值逐行取官网页外形尺寸表；除重量外单位为 mm。",
      "官网页尺寸图用于核对 φA、φU、F、N、P、R、H、J、K、L 等符号字形，不从图中推算表中未给出的值。",
    ]),
  }),
]);
