/* ==========================================================================
   REGISTRATION RULES

   One place that decides, for any event, whether people sign up on this
   site, what the button says, and what they pay. The website build and
   the server both read this file, so the page and the checkout can never
   disagree about a price.

   THREE KINDS OF EVENT

     Signs up here     "Take registrations on this site" is ticked, OR the
                       button has text but no link. People fill in a short
                       form on the events page. Free, or paid through
                       Stripe if a price is set.

     Club luncheon     A button link AND a guest fee. Members go to the
                       venue's link, guests pay the fee first. See
                       api/_lib/guestfee.js. Unchanged.

     Somewhere else    A button link and no guest fee. The button just
                       goes to the link.

   PRICES (dollars, in the admin)

     price         what non-members pay. Empty or 0 = free.
     memberPrice   what signed-in members pay. Empty = free for members.

   Guests on one registration pay the same rate as the person registering.
   A business membership covers its people, so a member bringing a
   coworker pays the member rate.
   ========================================================================== */

export const dollars = v => {
  const n = Number(String(v == null ? '' : v).replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : 0;
};

const link = e => String((e && e.rsvp && e.rsvp.href) || '').trim();

/* The luncheon: members to the venue's link, guests pay the fee first. */
export const isGated = e => Boolean(e && link(e) && Number(e.guestFee) > 0);

/* People sign up on this site. A button with text and no link used to
   draw a broken button; now it means "register here". */
export const signsUpHere = e => Boolean(
  e && e.id && !isGated(e) &&
  (e.register || (e.rsvp && String(e.rsvp.label || '').trim() && !link(e)))
);

export const guestPrice = e => dollars(e && e.price);
export const memberPrice = e => dollars(e && e.memberPrice);
export const isPaid = e => guestPrice(e) > 0 || memberPrice(e) > 0;
export const priceFor = (e, isMember) => isMember ? memberPrice(e) : guestPrice(e);

/* What the button says. Typed text wins, as long as there is no link
   (with a link, the typed text belongs to that link's button). */
export function buttonLabel(e) {
  const typed = String((e && e.rsvp && !link(e) && e.rsvp.label) || '').trim();
  if (typed) return typed;
  return isPaid(e) ? 'Register' : 'Save my spot';
}

export const money = n => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

/* One line for the event card. Empty for free events, where the cost
   field already says it. */
export function priceLine(e) {
  if (!isPaid(e)) return '';
  const m = memberPrice(e), g = guestPrice(e);
  if (m === g) return `${money(g)} per person, members and non-members. Paid online when you register.`;
  const mem = m ? `Members ${money(m)}` : 'Free for members';
  const gst = g ? `non-members ${money(g)}` : 'free for non-members';
  return `${mem}, ${gst}. Paid online when you register.`;
}

/* How many events can go through one checkout. Stripe's metadata has a
   500 character limit per value, and event ids run about 30. */
export const CART_MAX = 8;
