/* ==========================================================================
   ONE NOMINATION, ONE PAGE, CHAMBER BRANDING

   Makes a real PDF in the browser: selectable text, the chamber's own logo
   as vector art, and the website's fonts. The PDF tools in admin/vendor/
   are over a megabyte, so they load the first time somebody asks for a PDF
   and not before.

   IT IS ALWAYS ONE PAGE

   The answers start at 11 point. A long nomination steps the size down
   until everything fits. Nothing is ever cut off.
   ========================================================================== */

const W = 612, H = 792, M = 54;      // US Letter, 3/4 inch side margins
const BAND = 104, FOOT = 50;
const LOGO = { mark: '/assets/mark.svg', word: '/assets/wordmark-white.svg' };

/* Same season per award as the /nominations/ page. */
const TINT = {
  'nom-business': { bar: '#F19D30', ink: '#7A4A03', wash: '#FDF1DF' },
  'nom-citizen': { bar: '#818B52', ink: '#4E5629', wash: '#F1F3E7' }
};

let kit = null;
const load = () => kit || (kit = (async () => {
  const file = async (url, as) => {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`Could not load ${url}. Reload the page and try again.`);
    return r[as]();
  };
  const v = '/admin/vendor/';
  const [lib, head, body, bold, mark, word] = await Promise.all([
    import('./vendor/pdf-tools.js'),
    file(v + 'fraunces-600.ttf', 'arrayBuffer'), file(v + 'public-sans-400.ttf', 'arrayBuffer'), file(v + 'public-sans-700.ttf', 'arrayBuffer'),
    file(LOGO.mark, 'text'), file(LOGO.word, 'text')
  ]);
  const art = svg => {
    const d = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement;
    return {
      box: d.getAttribute('viewBox').split(/[\s,]+/).map(Number),
      paths: [...d.querySelectorAll('path')].map(p => [p.getAttribute('d'), p.getAttribute('fill')]).filter(p => p[1] && p[1] !== 'none')
    };
  };
  return { lib, fontkit: lib.fontkit, head, body, bold, mark: art(mark), word: art(word) };
})().catch(e => { kit = null; throw e; }));

/* n: { key, award, year, nominee, by: [[label, value]], sections: [[label, text]] } */
export async function nominationPdf(n) {
  const k = await load();
  const { PDFDocument, rgb } = k.lib;
  const hex = h => rgb(...[1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255));
  const doc = await PDFDocument.create();
  doc.registerFontkit(k.fontkit);
  const [head, body, bold] = await Promise.all([k.head, k.body, k.bold].map(f => doc.embedFont(f)));
  doc.setTitle(`${n.award} nomination: ${n.nominee}`);
  doc.setAuthor('Polk City Area Chamber of Commerce');

  const page = doc.addPage([W, H]);
  const tint = TINT[n.key] || TINT['nom-business'];
  const NAVY = hex('#062734'), SOFT = hex('#526A73'), INK = hex(tint.ink);

  /* The fonts have no emoji. Leave out what they cannot draw. */
  const known = new Map([head, body, bold].map(f => [f, new Set(f.getCharacterSet())]));
  const tidy = (s, f) => [...String(s || '').normalize('NFC').replace(/\t/g, ' ')]
    .filter(c => c === '\n' || known.get(f).has(c.codePointAt(0))).join('');

  const wide = (s, f, size) => f.widthOfTextAtSize(s, size);
  /* Words into lines. One too long for a line, like a web address, is split. */
  const wrap = (text, f, size, max) => {
    const lines = [];
    let line = '';
    for (let word of text.split(/ +/)) {
      if (!word) continue;
      if (line && wide(line + ' ' + word, f, size) <= max) { line += ' ' + word; continue; }
      if (line) lines.push(line);
      while (word.length > 1 && wide(word, f, size) > max) {
        let i = word.length - 1;
        while (i > 1 && wide(word.slice(0, i), f, size) > max) i--;
        lines.push(word.slice(0, i));
        word = word.slice(i);
      }
      line = word;
    }
    if (line) lines.push(line);
    return lines;
  };
  const text = (s, x, y, font, size, color) => page.drawText(s, { x, y, font, size, color });
  const art = (a, x, top, height) => {
    const s = height / a.box[3];
    for (const [d, fill] of a.paths) page.drawSvgPath(d, { x: x - a.box[0] * s, y: top + a.box[1] * s, scale: s, color: hex(fill) });
    return a.box[2] * s;
  };

  /* Header: navy band, logo, and the four seasons underneath. */
  page.drawRectangle({ x: 0, y: H - BAND, width: W, height: BAND, color: NAVY });
  const mw = art(k.mark, M, H - 16, 72);
  art(k.word, M + mw + 16, H - 34, 36);
  const tag = `${n.year} Chamber Awards`;
  text(tag, W - M - wide(tag, bold, 10.5), H - BAND / 2 - 4, bold, 10.5, hex('#F19D30'));
  ['#F19D30', '#9F6338', '#818B52', '#67A1B9'].forEach((c, i) =>
    page.drawRectangle({ x: i * W / 4, y: H - BAND - 5, width: W / 4, height: 5, color: hex(c) }));

  /* Who it is for. */
  let y = H - BAND - 36;
  text(`${n.award} nomination`, M, y, bold, 11, INK);
  const name = tidy(n.nominee, head).replace(/\s+/g, ' ').trim() || 'Nominee';
  let ns = 30, nameLines;
  while ((nameLines = wrap(name, head, ns, W - 2 * M)).length > 2 && ns > 12) ns -= 1;
  y -= 8;
  for (const l of nameLines) { y -= ns * 1.12; text(l, M, y, head, ns, NAVY); }
  y -= 20;

  /* Who sent it. Two to a row. */
  const by = n.by.map(([l, v]) => [l, tidy(v, body).trim()]).filter(b => b[1]);
  const cw = (W - 2 * M - 32) / 2;
  const cells = by.map(([l, v]) => ({ l, v: wrap(v, body, 10, cw - 12) }));
  const rows = [];
  for (let i = 0; i < cells.length; i += 2) rows.push(cells.slice(i, i + 2));
  const rh = r => 13 + Math.max(...r.map(c => c.v.length)) * 12.5;
  const bh = rows.reduce((t, r) => t + rh(r), 0) + (rows.length - 1) * 8 + 20;
  page.drawRectangle({ x: M, y: y - bh, width: W - 2 * M, height: bh, color: hex(tint.wash) });
  let ry = y - 10;
  for (const r of rows) {
    r.forEach((c, i) => {
      const x = M + 16 + i * cw;
      text(c.l, x, ry - 9, bold, 8.5, INK);
      c.v.forEach((s, j) => text(s, x, ry - 22 - j * 12.5, body, 10, NAVY));
    });
    ry -= rh(r) + 8;
  }
  y -= bh + 8;

  /* The answers, as large as will fit. */
  const parts = n.sections.map(([l, v]) => [l, tidy(v, body).split('\n').map(p => p.trim()).filter(Boolean)]).filter(p => p[1].length);
  const room = y - FOOT - 8;
  const lay = size => {
    const k2 = Math.min(1, size / 9);
    const g = { size, lead: size * 1.42, h: 14 * k2, over: 18 * k2, under: 5 * k2, para: size * 0.5 };
    g.parts = parts.map(([l, ps]) => [l, ps.map(p => wrap(p, body, size, W - 2 * M))]);
    g.height = g.parts.reduce((t, [, ps]) => t + g.over + g.h + g.under + (ps.length - 1) * g.para + ps.reduce((a, p) => a + p.length, 0) * g.lead, 0);
    return g;
  };
  let g = lay(11);
  while (g.height > room && g.size > 1) g = lay(g.size - 0.25);
  for (const [l, ps] of g.parts) {
    y -= g.over + g.h;
    text(l, M, y + 2, head, g.h, NAVY);
    y -= g.under;
    ps.forEach((p, i) => {
      if (i) y -= g.para;
      for (const line of p) { y -= g.lead; text(line, M, y + g.lead * 0.25, body, g.size, NAVY); }
    });
  }

  /* Footer. */
  page.drawLine({ start: { x: M, y: FOOT - 6 }, end: { x: W - M, y: FOOT - 6 }, thickness: 1, color: hex(tint.bar) });
  text('Polk City Area Chamber of Commerce', M, FOOT - 21, body, 8.5, SOFT);
  const site = 'polkcitychamber.com';
  text(site, W - M - wide(site, body, 8.5), FOOT - 21, body, 8.5, SOFT);
  return doc.save();
}
