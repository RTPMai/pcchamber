/* ==========================================================================
   A REAL EXCEL FILE, WITHOUT A LIBRARY

   An .xlsx is a zip of small XML files. This writes one with a tab per
   sheet, a bold header that stays put, filters, and wrapped text.

   sheets: [{ name, columns: [{ label, width }], rows: [[...]] }]

   Every cell is written as text. An answer that starts with = is shown as
   typed and never runs as a formula.
   ========================================================================== */

const enc = new TextEncoder();
const HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
const NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const PKG = 'http://schemas.openxmlformats.org/package/2006';

const esc = s => String(s == null ? '' : s)
  .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const col = i => (i >= 26 ? col(Math.floor(i / 26) - 1) : '') + String.fromCharCode(65 + (i % 26));

function sheetXml({ columns, rows }) {
  const cell = (v, r, c, style) =>
    `<c r="${col(c)}${r}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${esc(String(v == null ? '' : v).slice(0, 32000))}</t></is></c>`;
  const all = [columns.map(c => c.label), ...rows];
  return `${HEAD}<worksheet xmlns="${NS}">`
    + '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>'
    + `<cols>${columns.map((c, i) => `<col min="${i + 1}" max="${i + 1}" width="${c.width}" customWidth="1"/>`).join('')}</cols>`
    + `<sheetData>${all.map((row, r) => `<row r="${r + 1}">${row.map((v, c) => cell(v, r + 1, c, r ? 2 : 1)).join('')}</row>`).join('')}</sheetData>`
    + `<autoFilter ref="A1:${col(columns.length - 1)}${all.length}"/></worksheet>`;
}

const STYLES = `${HEAD}<styleSheet xmlns="${NS}">`
  + '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts>'
  + '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF062734"/></patternFill></fill></fills>'
  + '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>'
  + '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
  + '<cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
  + '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>'
  + '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs></styleSheet>';

const CRC = Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n >>> 0;
});
const crc32 = b => {
  let c = 0xffffffff;
  for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

/* A plain zip, nothing compressed. The files are small. Each file is
   [name, text or bytes]. Also used for the nomination PDFs. */
export function zip(files, type = 'application/zip') {
  const parts = [], dir = [];
  let at = 0;
  const record = (sig, size, fill) => {
    const v = new DataView(new ArrayBuffer(size));
    v.setUint32(0, sig, true);
    fill(v);
    return new Uint8Array(v.buffer);
  };
  for (const [name, text] of files) {
    const n = enc.encode(name), d = typeof text === 'string' ? enc.encode(text) : text, crc = crc32(d), start = at;
    const common = (v, o) => {
      v.setUint16(o, 20, true); v.setUint16(o + 2, 0x0800, true);
      v.setUint16(o + 8, 0x21, true);              // 1 January 1980
      v.setUint32(o + 10, crc, true); v.setUint32(o + 14, d.length, true);
      v.setUint32(o + 18, d.length, true); v.setUint16(o + 22, n.length, true);
    };
    parts.push(record(0x04034b50, 30, v => common(v, 4)), n, d);
    at += 30 + n.length + d.length;
    dir.push(record(0x02014b50, 46, v => { v.setUint16(4, 20, true); common(v, 6); v.setUint32(42, start, true); }), n);
  }
  const size = dir.reduce((t, b) => t + b.length, 0);
  const end = record(0x06054b50, 22, v => {
    v.setUint16(8, files.length, true); v.setUint16(10, files.length, true);
    v.setUint32(12, size, true); v.setUint32(16, at, true);
  });
  return new Blob([...parts, ...dir, end], { type });
}

export function workbook(sheets) {
  const n = sheets.map((_, i) => i + 1);
  const type = 'application/vnd.openxmlformats-officedocument.spreadsheetml.';
  return zip([
    ['[Content_Types].xml', `${HEAD}<Types xmlns="${PKG}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${type}sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="${type}styles+xml"/>${n.map(i => `<Override PartName="/xl/worksheets/sheet${i}.xml" ContentType="${type}worksheet+xml"/>`).join('')}</Types>`],
    ['_rels/.rels', `${HEAD}<Relationships xmlns="${PKG}/relationships"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml', `${HEAD}<workbook xmlns="${NS}" xmlns:r="${REL}"><sheets>${sheets.map((s, i) => `<sheet name="${esc(s.name.replace(/[\\/?*[\]:]/g, ' ').slice(0, 31))}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels', `${HEAD}<Relationships xmlns="${PKG}/relationships">${n.map(i => `<Relationship Id="rId${i}" Type="${REL}/worksheet" Target="worksheets/sheet${i}.xml"/>`).join('')}<Relationship Id="rId${n.length + 1}" Type="${REL}/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml', STYLES],
    ...sheets.map((s, i) => [`xl/worksheets/sheet${i + 1}.xml`, sheetXml(s)])
  ], 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
}
