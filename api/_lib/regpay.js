/* ==========================================================================
   PAYING FOR EVENTS REGISTERED ON THIS SITE

   For events that sign up here and have a price (see data/registration.js).
   One Stripe checkout covers one event or a cart of several, so somebody
   can sign up for the next few luncheons in one go and get one receipt.

   HOW IT FLOWS

     1. The form posts to /api/events. The server works out each price
        itself (member or not comes from sign-in, never from the browser).
     2. Free carts are registered straight away. Anything over $0 goes to
        Stripe Checkout.
     3. When Stripe says it is paid, everybody lands on each event's
        check-in list and gets one confirmation email. The return page and
        the webhook both do this; whichever is second does nothing.
     4. A refund in the Stripe dashboard marks the registrations refunded
        on the check-in list. They stay on the list, so the door knows.

   Nothing is held while somebody is on the Stripe page. An unpaid checkout
   just expires on Stripe's side after 24 hours and nothing was written.

   SETTINGS

   The same two as the luncheon guest fee (see api/_lib/guestfee.js). For
   refunds to show up, the Stripe webhook also needs the charge.refunded
   event ticked, next to checkout.session.completed.
   ========================================================================== */

import { kv } from './store.js';
import { sendMail, mailMissing } from './mail.js';
import { stripe, calendar } from './guestfee.js';
import { SITE } from '../../data/site.js';

const KEEP = String(60 * 60 * 24 * 400);
/* "Wednesday, January 14, 11:30 am to 1 pm". Same as api/events.js, here
   so the webhook's emails read the same as the return page's. */
export function whenLine(e) {
  const d = new Date(e.date + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' });
  const t = s => {
    const [h, m] = s.split(':').map(Number);
    return `${(h % 12) || 12}${m ? ':' + String(m).padStart(2, '0') : ''} ${h < 12 ? 'am' : 'pm'}`;
  };
  return e.start ? `${d}, ${t(e.start)}${e.end ? ' to ' + t(e.end) : ''}` : d;
}

const fieldFor = sessionId => 'pay-' + sessionId.slice(-16);

/* lines: [{ e, cents, qty }]. person: { name, email, business, guests, member } */
export function createRegCheckout(lines, person, origin) {
  const form = {
    mode: 'payment',
    customer_email: person.email,
    'metadata[kind]': 'reg',
    'metadata[events]': lines.map(l => l.e.id).join(','),
    'metadata[amounts]': lines.map(l => l.cents).join(','),
    'metadata[name]': person.name,
    'metadata[business]': person.business || '',
    'metadata[guests]': String(person.guests || 0),
    'metadata[member]': person.member || '',
    'payment_intent_data[description]': `Chamber events, ${person.name}: ${lines.map(l => l.e.title).join('; ')}`.slice(0, 1000),
    success_url: `${origin}/events/registered/?s={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/events/`
  };
  lines.forEach((l, i) => {
    form[`line_items[${i}][quantity]`] = String(l.qty);
    form[`line_items[${i}][price_data][currency]`] = 'usd';
    form[`line_items[${i}][price_data][unit_amount]`] = String(l.cents);
    form[`line_items[${i}][price_data][product_data][name]`] = `${l.e.title}, ${l.e.date}`;
    form[`line_items[${i}][price_data][product_data][description]`] =
      `${l.e.where || 'Polk City'}. ${person.member ? 'Member' : 'Non-member'} rate, per person.`;
  });
  return stripe('/checkout/sessions', form);
}

/* Put everyone from a paid checkout on their events' lists. Returns the
   events, or null if it was not a paid event registration. */
export async function recordRegPaid(session, when = whenLine) {
  if (session.payment_status !== 'paid' || session.metadata?.kind !== 'reg') return null;
  const md = session.metadata;
  const ids = String(md.events || '').split(',').filter(Boolean);
  const cents = String(md.amounts || '').split(',').map(Number);
  const guests = Number(md.guests) || 0;
  const all = calendar();
  const field = fieldFor(session.id);
  const email = (session.customer_details?.email || session.customer_email || '').toLowerCase();
  const pi = typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id || '';

  const events = [];
  for (let i = 0; i < ids.length; i++) {
    const e = all.find(x => x.id === ids[i]);
    if (!e) continue;
    events.push(e);
    if (await kv('HGET', `rsvp:${e.id}`, field)) continue;
    await kv('HSET', `rsvp:${e.id}`, field, JSON.stringify({
      id: field,
      name: md.name || 'Guest',
      email,
      business: md.business || '',
      guests,
      member: md.member || null,
      ticket: false,
      paid: ((cents[i] || 0) * (1 + guests)) / 100,
      via: 'online',
      session: session.id,
      at: new Date().toISOString(),
      checkedIn: null
    }));
    await kv('EXPIRE', `rsvp:${e.id}`, KEEP);
  }
  if (pi) await kv('SET', `regpi:${pi}`, JSON.stringify({ events: ids, field }), 'EX', KEEP);

  const first = await kv('SET', `reg:mailed:${session.id}`, '1', 'NX', 'EX', String(60 * 60 * 24 * 60));
  if (first === 'OK' && email && events.length && !mailMissing().length) {
    try {
      await sendMail({
        to: email,
        subject: events.length === 1 ? `You are registered: ${events[0].title}` : `You are registered for ${events.length} chamber events`,
        text: confirmation(md.name, guests, events, when, (session.amount_total || 0) / 100),
        headers: { 'Reply-To': SITE.email }
      });
    } catch (err) {
      console.error('registration email failed', err.detail || err);
    }
  }
  return events;
}

/* The confirmation email, free or paid. when(e) formats the date line. */
export function confirmation(name, guests, events, when, paid) {
  const first = String(name || '').split(' ')[0] || 'there';
  const lines = [`Hi ${first},`, ''];
  lines.push(events.length === 1
    ? `You are on the list for ${events[0].title}${guests ? `, plus ${guests} guest${guests === 1 ? '' : 's'}` : ''}.`
    : `You are on the list for these ${events.length} events${guests ? `, plus ${guests} guest${guests === 1 ? '' : 's'} at each` : ''}:`);
  for (const e of events) {
    lines.push('');
    if (events.length > 1) lines.push(e.title);
    lines.push((when || whenLine)(e));
    const where = [e.where, e.address].filter(Boolean).join(', ');
    if (where) lines.push(where);
    lines.push(`Add it to your calendar: ${SITE.url}/events/ics/${e.id}.ics`);
  }
  lines.push('');
  if (paid) lines.push(`Paid: $${paid.toFixed(2)}. Your receipt comes separately from Stripe.`, '');
  lines.push('Cannot make it after all? Reply to this email and let us know.', '', SITE.name);
  return lines.join('\n');
}

/* Stripe's charge.refunded. Marks the registrations refunded; leaves them
   on the list so whoever is at the door can see what happened. */
export async function recordRefund(charge) {
  const pi = typeof charge.payment_intent === 'string' ? charge.payment_intent : charge.payment_intent?.id;
  if (!pi) return;
  const raw = await kv('GET', `regpi:${pi}`);
  if (!raw) return;
  const { events, field } = JSON.parse(raw);
  const amount = (charge.amount_refunded || 0) / 100;
  const full = charge.refunded === true;
  for (const id of events) {
    const r = await kv('HGET', `rsvp:${id}`, field);
    if (!r) continue;
    const rec = JSON.parse(r);
    rec.refunded = full ? 'full' : `$${amount.toFixed(2)} of the charge`;
    await kv('HSET', `rsvp:${id}`, field, JSON.stringify(rec));
  }
}
