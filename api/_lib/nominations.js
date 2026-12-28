/* ==========================================================================
   AWARDS NOMINATIONS, KEPT FOR THE SPREADSHEET

   Each online nomination is emailed to the chamber and also saved here, so
   the admin's Award nominations screen can download them all as an Excel
   workbook.

   The store: nom:<year>, a hash of Resend email id -> the nomination.
   Kept 400 days, like event registrations.

   CATCHING UP FROM RESEND

   Saving started after the 2026 nominations had closed. Those exist only
   as emails, so opening the screen also reads the chamber's copies back
   from Resend and saves any it does not have. The email id is the key, so
   nothing lands twice. Resend keeps sent email for about 30 days.

   Reading needs a Resend key with Full access. If RESEND_API_KEY is
   "Sending access" only, make a second key with Full access and put it in
   Vercel as RESEND_READ_KEY. It can be deleted once the list is in.
   ========================================================================== */

import { kv, kvPipeline, storeReady, hashToObject } from './store.js';
import { NOMINATIONS, BUSINESS_NOMINATION, CITIZEN_NOMINATION } from '../../data/forms.js';

const AWARDS = [BUSINESS_NOMINATION, CITIZEN_NOMINATION];
const KEEP = 400 * 86400;
const hashKey = year => `nom:${year}`;

export const nominationSubject = form => `Website form: ${form.subject}`;

/* Called after the email has gone. A problem here never fails the form:
   the chamber already has the email, and the screen can read it back. */
export async function saveNomination(form, values, id) {
  if (!storeReady() || !id) return;
  try {
    const entry = { award: form.key, at: new Date().toISOString(), values };
    await kvPipeline([
      ['HSET', hashKey(NOMINATIONS.year), id, JSON.stringify(entry)],
      ['EXPIRE', hashKey(NOMINATIONS.year), KEEP]
    ]);
  } catch (err) { console.error('could not save nomination', err, err.detail || ''); }
}

/* The email body back into answers. handleForm writes "Label: answer" in
   form order, skipping blanks, and answers can run over several lines. So
   look for each label in turn, at the start of a line, after the last. */
export function parseNomination(form, text) {
  let s = String(text || '').replace(/\r/g, '');
  const end = s.lastIndexOf('\n\nSent automatically by ');
  if (end >= 0) s = s.slice(0, end);
  const found = [];
  let from = 0;
  for (const f of form.fields) {
    const mark = `\n${f.label}: `;
    const at = s.indexOf(mark, from);
    if (at < 0) continue;
    from = at + mark.length;
    found.push({ id: f.id, at, start: from });
  }
  const values = {};
  found.forEach((x, i) => { values[x.id] = s.slice(x.start, i + 1 < found.length ? found[i + 1].at : s.length).trim(); });
  return values.nominee ? values : null;
}

/* Resend writes 2026-04-03 22:13:42.674981+00, which is not quite ISO. */
export const isoTime = t => {
  const d = new Date(String(t || '').replace(' ', 'T').replace(/(\.\d{3})\d+/, '$1').replace(/\+00$/, 'Z'));
  return isNaN(d) ? '' : d.toISOString();
};

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function read(path) {
  const key = (process.env.RESEND_READ_KEY || process.env.RESEND_API_KEY || '').trim();
  if (!key) throw new Error('Email is not set up, so past nominations could not be read back.');
  for (let tries = 0; ; tries++) {
    const res = await fetch('https://api.resend.com' + path, { headers: { Authorization: `Bearer ${key}` } });
    if (res.status === 429 && tries < 4) { await sleep(1000); continue; }
    if (res.ok) return res.json();
    const detail = await res.text();
    if (res.status === 401 || res.status === 403) {
      throw Object.assign(new Error('Resend would not let the site read sent email. In Resend, make an API key with Full access, add it in Vercel as RESEND_READ_KEY, and redeploy.'), { detail });
    }
    throw Object.assign(new Error(`Resend did not answer (${res.status}). Try again in a minute.`), { detail });
  }
}

async function catchUp(have) {
  const found = [];
  let after = '';
  const stopAt = Date.now() + 25000;      // the function itself gets 60 seconds
  for (;;) {
    const page = await read(`/emails?limit=100${after ? '&after=' + encodeURIComponent(after) : ''}`);
    const list = page.data || [];
    for (const m of list) {
      const form = AWARDS.find(f => String(m.subject || '').startsWith(nominationSubject(f)));
      if (form && !have[m.id] && isoTime(m.created_at).startsWith(String(NOMINATIONS.year))) found.push({ id: m.id, form });
    }
    if (!page.has_more || !list.length) break;
    if (Date.now() > stopAt) throw new Error('There is a lot of sent email to look through and it ran out of time.');
    after = list[list.length - 1].id;
    await sleep(150);
  }

  let unread = 0;
  for (const { id, form } of found) {
    if (Date.now() > stopAt + 20000) throw new Error('Not all of them were read. Open this screen again to get the rest.');
    const m = await read(`/emails/${encodeURIComponent(id)}`);
    const values = parseNomination(form, m.text);
    if (!values) { unread++; continue; }
    have[id] = { award: form.key, at: isoTime(m.created_at), values };
    await kv('HSET', hashKey(NOMINATIONS.year), id, JSON.stringify(have[id]));
    await sleep(150);
  }
  if (found.length) await kv('EXPIRE', hashKey(NOMINATIONS.year), KEEP);
  if (unread) throw new Error(`${unread} nomination email${unread === 1 ? '' : 's'} could not be read. Check the chamber inbox for ${unread === 1 ? 'it' : 'them'}.`);
}

/* Everything, grouped by award, plus a plain note if catching up did not
   work. What is already saved still comes back when Resend says no. */
export async function listNominations() {
  const have = {};
  for (const [id, json] of Object.entries(hashToObject(await kv('HGETALL', hashKey(NOMINATIONS.year))))) {
    try { have[id] = JSON.parse(json); } catch { /* skip one bad row */ }
  }
  let note = '';
  /* Past Resend's 30 days there is nothing left to catch up on. */
  if (Date.now() < Date.parse(NOMINATIONS.closes) + 35 * 86400000) {
    try { await catchUp(have); }
    catch (err) { console.error('nomination catch up', err, err.detail || ''); note = err.message; }
  }
  const all = Object.values(have).sort((a, b) => a.at.localeCompare(b.at));
  return {
    year: NOMINATIONS.year,
    note,
    awards: AWARDS.map(f => ({
      key: f.key,
      name: f.subject.replace(/ nomination$/, ''),
      fields: f.fields.map(x => ({ id: x.id, label: x.label, long: x.type === 'textarea' })),
      rows: all.filter(n => n.award === f.key).map(n => ({ at: n.at, values: n.values }))
    }))
  };
}
