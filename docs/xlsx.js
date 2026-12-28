// Writes .xlsx files in the browser: a zip archive of a few XML parts.

const CRC = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return (bytes) => {
    let crc = 0xffffffff;
    for (const byte of bytes) crc = table[(crc ^ byte) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  };
})();

// A zip archive with its files stored as they are, which is all a
// spreadsheet of this size needs.
function zip(files) {
  const encoder = new TextEncoder();
  const parts = [];
  const directory = [];
  let offset = 0;
  const header = (signature, name, data, extra) => {
    const bytes = new Uint8Array(extra.length ? 46 + name.length : 30 + name.length);
    const view = new DataView(bytes.buffer);
    let at = 0;
    const u16 = (value) => { view.setUint16(at, value, true); at += 2; };
    const u32 = (value) => { view.setUint32(at, value, true); at += 4; };
    u32(signature);
    if (extra.length) u16(20);
    u16(20); u16(0x0800); u16(0); u16(0); u16(0x21);
    u32(CRC(data)); u32(data.length); u32(data.length);
    u16(name.length); u16(0);
    if (extra.length) { u16(0); u16(0); u16(0); u32(0); u32(extra[0]); }
    bytes.set(name, at);
    return bytes;
  };
  for (const [path, text] of files) {
    const name = encoder.encode(path);
    const data = encoder.encode(text);
    const local = header(0x04034b50, name, data, []);
    directory.push(header(0x02014b50, name, data, [offset]));
    parts.push(local, data);
    offset += local.length + data.length;
  }
  const size = directory.reduce((sum, entry) => sum + entry.length, 0);
  const end = new Uint8Array(22);
  const view = new DataView(end.buffer);
  view.setUint32(0, 0x06054b50, true);
  view.setUint16(8, files.length, true);
  view.setUint16(10, files.length, true);
  view.setUint32(12, size, true);
  view.setUint32(16, offset, true);
  return new Blob([...parts, ...directory, end], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}

// What XML cannot hold is dropped, and a cell is cut at the most a
// spreadsheet takes.
const CELL_LIMIT = 32767;
const xmlText = (text) => String(text).slice(0, CELL_LIMIT).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, "")
  .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const columnName = (index) => index < 26 ? String.fromCharCode(65 + index) : columnName(Math.floor(index / 26) - 1) + String.fromCharCode(65 + index % 26);

// One worksheet. Every cell is text, so that a phone number keeps its
// leading zero and nothing is taken for a formula. `cells` adds single
// cells by reference, as the mark some upload pages look for; they must
// lie below the rows.
export function worksheet(rows, cells = {}, numbers = []) {
  const cell = (value, c, r) => {
    if (value === "") return "";
    const ref = `${columnName(c)}${r + 1}`;
    // A column of counts is written as numbers below its header, so that it can be summed.
    if (r > 0 && numbers.includes(c) && /^\d{1,9}$/.test(value)) return `<c r="${ref}"><v>${value}</v></c>`;
    return `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${xmlText(value)}</t></is></c>`;
  };
  const lines = rows.map((row, r) => `<row r="${r + 1}">` + row.map((value, c) => cell(value, c, r)).join("") + "</row>");
  for (const [ref, value] of Object.entries(cells)) {
    lines.push(`<row r="${ref.replace(/\D/g, "")}"><c r="${ref}" t="inlineStr"><is><t>${xmlText(value)}</t></is></c></row>`);
  }
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${lines.join("")}</sheetData></worksheet>`;
}

// A workbook of the given sheets, each a name and the XML of a worksheet.
export function workbook(sheets) {
  const ns = "http://schemas.openxmlformats.org";
  const files = [
    ["[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="${ns}/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`],
    ["_rels/.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${ns}/package/2006/relationships"><Relationship Id="rId1" Type="${ns}/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ["xl/workbook.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="${ns}/spreadsheetml/2006/main" xmlns:r="${ns}/officeDocument/2006/relationships"><sheets>${sheets.map(([name], i) => `<sheet name="${xmlText(name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets></workbook>`],
    ["xl/_rels/workbook.xml.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${ns}/package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${ns}/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("")}</Relationships>`],
    ...sheets.map(([, xml], i) => [`xl/worksheets/sheet${i + 1}.xml`, xml]),
  ];
  return zip(files);
}
