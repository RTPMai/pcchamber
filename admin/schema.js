/* ==========================================================================
   WHAT THE ADMIN CAN EDIT

   Everything the admin shows is described here. Adding a field is a line in
   this file, not a change to the interface. If you add one, add it to the
   matching JSON too or existing entries will just show it blank.

   Field types
     text      one line
     textarea  a paragraph
     select    a fixed list, from options
     date      YYYY-MM-DD, shown as a date picker
     time      HH:MM, 24 hour
     url       validated as a web address
     email
     tel
     check     a yes or no
     list      several short strings, one per line
     members   pick chamber members from the directory

   derive builds a value automatically when somebody adds a new entry, so
   they never have to fill in a reference or a web address by hand. It only
   runs on add, never on an existing entry, because these become permanent
   web addresses the moment they are published.

   Section options for the Website wording group
     group     'wording' puts the section under Website wording instead of
               on the home screen
     fixed     the entries are set in the code. People change what they
               say but cannot add or remove them
     reorder   shows Up buttons so the order on the page can be changed
     helpFrom  on a field: take its help sentence from the entry itself

   help is the sentence under the label. Write it for somebody who has never
   done this before, and say what happens as a result of the choice, not what
   the field is called.
   ========================================================================== */

/* Turns a name into something safe for a web address. Same rules the
   directory importer uses, so a business added here and a business added
   from a spreadsheet end up with the same shape of address. */
export const slug = s => String(s).toLowerCase()
  .replace(/&/g, ' and ')
  .replace(/['\u2019`.,]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .replace(/-(llc|inc|co|corp|ltd|pc|pllc|lc)$/g, '')
  .replace(/^-+|-+$/g, '')
  .slice(0, 60);

export const COLLECTIONS = [
  {
    id: 'events',
    file: 'events.json',
    key: 'calendar',
    season: 'sun',
    title: 'Events',
    blurb: 'The luncheon, Coffee and Connections, and anything else with a date.',
    note: 'Events disappear from the site by themselves the day after they happen. You do not need to come back and delete them.',
    sort: 'date',
    label: e => e.title || 'Untitled event',
    sub: e => [e.date, e.where].filter(Boolean).join(' · '),
    fields: [
      { id: 'title', label: 'Event name', type: 'text', required: true },
      { id: 'date', label: 'Date', type: 'date', required: true },
      { id: 'start', label: 'Start time', type: 'time', required: true,
        help: 'Local time, the time you would say out loud. The website works out the rest.' },
      { id: 'end', label: 'End time', type: 'time', required: true },
      { id: 'where', label: 'Venue name', type: 'text', required: true },
      { id: 'address', label: 'Full address', type: 'text',
        help: 'Goes into the calendar file, so it works in someone\u2019s phone maps.' },
      { id: 'venue', label: 'Is the venue a chamber member?', type: 'members', max: 1,
        help: 'If so, the event links to their directory page. Leave empty if not.' },
      { id: 'summary', label: 'What is it', type: 'textarea', required: true,
        help: 'One plain sentence. This is what people read before deciding to come.' },
      { id: 'detail', label: 'Anything else', type: 'textarea',
        help: 'Optional. A second paragraph for the things that need explaining.' },
      { id: 'cost', label: 'Cost', type: 'text',
        help: 'Write "Free" if it is free. Leaving it blank makes people assume it is not.' },
      { id: 'rsvpLabel', label: 'Button text', type: 'text', path: 'rsvp.label',
        help: 'For example, Register or Save my spot. With no link, people sign up right here on the website. With a link, the button goes there. Leave both empty for no button.' },
      { id: 'rsvpHref', label: 'Button link', type: 'url', path: 'rsvp.href',
        help: 'Only if people register on another website. Leave empty to take sign-ups here.' },
      { id: 'audience', label: 'Who can come', type: 'select', options: ['public', 'members'],
        labels: { public: 'Anyone', members: 'Members only' } },
      { id: 'register', label: 'Take registrations on this site', type: 'check',
        help: 'Adds a sign-up button that collects names here, even with no button text. The button says Save my spot for free events and Register for paid ones, unless you typed your own. Any event can still be checked in at the door.' },
      { id: 'memberPrice', label: 'Price for members', type: 'text',
        help: 'Dollars, for example 10. For events that sign up on this site. Signed-in members pay this. Leave empty and members register free.' },
      { id: 'price', label: 'Price for non-members', type: 'text',
        help: 'Dollars, for example 10. Paid online through Stripe when they register. Leave empty and it is free. Guests on a registration pay the same rate as the person registering.' },
      { id: 'capacity', label: 'How many people fit', type: 'text',
        help: 'Optional. Registration closes when it is full, counting guests. Leave empty for no limit.' },
      { id: 'guestFee', label: 'Guest fee for non-members', type: 'text',
        help: 'Only for events that register on another website, like the club luncheon. Dollars, for example 10. When this and the button link are both set, members go straight to the link and everyone else pays this first, online. The link is then never shown publicly. For events that sign up here, use the two prices above instead.' },
      { id: 'tickets', label: 'Luncheon tickets can be used', type: 'check',
        help: 'Lets members bring someone on one of their luncheon tickets. Checking that person in logs the ticket in the benefits tracker.' },
      { id: 'season', label: 'Color', type: 'select', options: ['sun', 'autumn', 'spring', 'winter'],
        labels: { sun: 'Orange', autumn: 'Brown', spring: 'Green', winter: 'Blue' },
        help: 'Cosmetic. Keeps the luncheons looking like each other.' },
      { id: 'id', label: 'Reference', type: 'text', required: true, advanced: true,
        derive: e => slug(`${e.title || 'event'}-${e.date || ''}`),
        help: 'Filled in for you from the name and date. Used for the calendar file. Never reuse one.' }
    ]
  },

  {
    id: 'members',
    file: 'members.json',
    key: 'members',
    season: 'spring',
    title: 'Member directory',
    blurb: 'Every member, their contact details, and the sentence describing what they do.',
    note: 'Slugs are permanent. Once a page is public and search engines have found it, changing the slug breaks every link pointing at it.',
    sort: 'name',
    label: m => m.name,
    sub: m => [m.sizeRequested ? 'Size request waiting' : null, m.summary ? null : 'No description yet', m.city].filter(Boolean).join(' · '),
    flag: m => !m.summary,
    flagNote: 'Needs a sentence',
    fields: [
      { id: 'name', label: 'Business name', type: 'text', required: true },
      { id: 'summary', label: 'What they do', type: 'textarea',
        help: 'One plain sentence, as they would say it. This shows in the list. Ask the member rather than guessing.' },
      { id: 'about', label: 'Longer description', type: 'textarea',
        help: 'Optional. A paragraph on their own page.' },
      { id: 'category', label: 'Category', type: 'select', from: 'categories', required: true },
      { id: 'tier', label: 'Membership level', type: 'select',
        options: ['individual', 'basic', 'partner', 'investor', 'sponsor', 'champion'],
        labels: { individual: 'Individual', basic: 'Basic Business', partner: 'Community Partner',
          investor: 'Community Investor', sponsor: 'Community Sponsor', champion: 'Community Champion' },
        help: 'What they pay for. Sets their place in the directory and what the benefits tracker counts against.' },
      { id: 'size', label: 'Size, for dues', type: 'select',
        options: ['small', 'mid', 'large', 'nonprofit'],
        labels: { small: 'Under 5 employees', mid: '5 to 15 employees', large: '16 or more employees', nonprofit: 'Nonprofit, any size' },
        help: 'Only matters for Basic Business, which is priced by size. Needed before they can be sent a dues invoice. Members can ask for a size from their own listing; it shows at the top of this page for you to approve.' },
      { id: 'city', label: 'Town', type: 'text' },
      { id: 'person', label: 'Contact name', type: 'text', path: 'contact.person' },
      { id: 'phone', label: 'Phone', type: 'tel', path: 'contact.phone' },
      { id: 'email', label: 'Email', type: 'email', path: 'contact.email' },
      { id: 'web', label: 'Website', type: 'url', path: 'contact.web' },
      { id: 'address', label: 'Address', type: 'text', path: 'contact.address' },
      { id: 'serves', label: 'What they offer', type: 'list',
        help: 'One per line. Shows as tags on their page. Optional.' },
      { id: 'access', label: 'Who can sign in as this member', type: 'list',
        help: 'One email address per line. Anybody listed can sign in as this business. The first address is the owner, who can add and remove the others from their own account page. Move a different address to the top to change the owner. Left empty, the contact email above is used.' },
      { id: 'unlisted', label: 'Keep off the public directory', type: 'check',
        help: 'For Individual members. They can still sign in and use member benefits, but get no public page.' },
      { id: 'logo', label: 'Logo file', type: 'text',
        help: 'Optional, for example /assets/members/their-slug.svg. Without one they get their initial.' },
      { id: 'logoDark', label: 'Logo needs a dark background', type: 'check',
        help: 'Tick this for a white or very light logo, which would disappear on the usual white plate.' },
      { id: 'dues', label: 'Dues override', type: 'text', advanced: true,
        help: 'Leave empty to charge their level\u2019s price. A number here, like 500, replaces it. 0 means they are not sent an invoice. Record the board decision somewhere when you use this.' },
      { id: 'slug', label: 'Web address', type: 'text', required: true, advanced: true,
        derive: m => slug(m.name || ''),
        help: 'Filled in from the business name. Their page is at /directory/this/. Do not change it once the site is live.' }
    ]
  },

  {
    id: 'deals',
    file: 'deals.json',
    key: 'deals',
    season: 'autumn',
    title: 'Member deals',
    blurb: 'Discounts members post for each other and for everyone. Members manage their own; this is for fixing or taking one down.',
    note: 'Members post these themselves from their account. Change one here only to fix a mistake or take down something that should not be up.',
    sort: 'added',
    label: d => d.title || 'Untitled deal',
    sub: d => [d.member, d.for === 'members' ? 'for members' : 'for everyone', d.expires ? 'ends ' + d.expires : null].filter(Boolean).join(' \u00b7 '),
    fields: [
      { id: 'member', label: 'Member', type: 'members', max: 1, required: true },
      { id: 'title', label: 'The offer', type: 'text', required: true },
      { id: 'detail', label: 'How to claim it', type: 'textarea' },
      { id: 'for', label: 'Who it is for', type: 'select', options: ['everyone', 'members'],
        labels: { everyone: 'Anyone', members: 'Other chamber members' } },
      { id: 'code', label: 'Promo code', type: 'text' },
      { id: 'expires', label: 'Ends', type: 'date', help: 'Optional. Comes down by itself the day after.' },
      { id: 'added', label: 'Posted', type: 'date', advanced: true },
      { id: 'id', label: 'Reference', type: 'text', required: true, advanced: true,
        derive: d => slug(`${d.member || 'deal'}-${d.title || ''}`).slice(0, 40) }
    ]
  },

  {
    id: 'sponsorships',
    file: 'sponsorships.json',
    key: 'sponsorships',
    season: 'autumn',
    title: 'Sponsorship menu',
    blurb: 'What the chamber sells sponsorships of, and the price. The invoice screen picks from this list.',
    note: 'Changing a price here changes it for invoices sent from now on. Invoices already sent keep the price they went out at.',
    sort: 'name',
    label: x => x.name || 'Untitled sponsorship',
    sub: x => [x.price ? '$' + x.price : null, x.retired ? 'not offered now' : null].filter(Boolean).join(' \u00b7 '),
    fields: [
      { id: 'name', label: 'Sponsorship', type: 'text', required: true,
        help: 'How it reads on the invoice. "Golf tournament hole sponsor 2027".' },
      { id: 'price', label: 'Price in dollars', type: 'text', required: true,
        help: 'Just the number, like 500. The invoice screen can change it for one invoice if needed.' },
      { id: 'detail', label: 'What they get', type: 'textarea',
        help: 'Optional. Shown on the invoice under the line, so the sponsor knows what they paid for.' },
      { id: 'retired', label: 'Not offered right now', type: 'check',
        help: 'Hides it from the invoice screen without losing it.' },
      { id: 'id', label: 'Reference', type: 'text', required: true, advanced: true,
        derive: x => slug(x.name || 'sponsorship').slice(0, 40),
        help: 'Filled in for you.' }
    ]
  },

  {
    id: 'jobs',
    file: 'jobs.json',
    key: 'jobs',
    season: 'spring',
    title: 'Job board',
    blurb: 'Openings at member businesses. Free for members to post.',
    note: 'A posting comes off the site on its own the day after it closes. Only post jobs a member has actually sent you.',
    sort: 'posted',
    label: j => j.title,
    sub: j => [j.demo ? 'DEMO' : null, j.type, j.closes ? 'closes ' + j.closes : null].filter(Boolean).join(' · '),
    fields: [
      { id: 'title', label: 'Job title', type: 'text', required: true },
      { id: 'member', label: 'Which member is hiring', type: 'members', max: 1, required: true },
      { id: 'type', label: 'Type', type: 'select', options: ['Full time', 'Part time', 'Seasonal', 'Contract'] },
      { id: 'pay', label: 'Pay', type: 'text',
        help: 'Put a real number. Postings without one get a fraction of the applications.' },
      { id: 'summary', label: 'What the job is', type: 'textarea', required: true },
      { id: 'detail', label: 'Anything else', type: 'textarea' },
      { id: 'applyLabel', label: 'Button text', type: 'text', path: 'apply.label' },
      { id: 'applyHref', label: 'How to apply', type: 'text', path: 'apply.href',
        help: 'A web address, or mailto:someone@example.com, or tel:5155550000' },
      { id: 'posted', label: 'Date posted', type: 'date', required: true },
      { id: 'closes', label: 'Closing date', type: 'date', required: true,
        help: 'It comes off the site the day after this.' },
      { id: 'demo', label: 'Demo posting', type: 'check',
        help: 'Shows a DEMO tag and keeps it out of Google. For showing the board how it works, not for real openings.' },
      { id: 'id', label: 'Reference', type: 'text', required: true, advanced: true,
        derive: j => slug(`${j.title || 'job'}-${j.posted || ''}`),
        help: 'Filled in for you. Never reuse one.' }
    ]
  },

  {
    id: 'news',
    file: 'news.json',
    key: 'posts',
    season: 'autumn',
    title: 'News and spotlights',
    blurb: 'Chamber news, and the member spotlights that Investor members and up are promised.',
    note: 'If this page is empty a year from now, the spotlight benefit is not being delivered and members can see that.',
    sort: '-date',
    label: p => p.title,
    sub: p => [p.date, p.kind === 'spotlight' ? 'Spotlight' : 'News'].join(' · '),
    fields: [
      { id: 'title', label: 'Headline', type: 'text', required: true,
        help: 'Plain, not clever. It has to work as a link on Facebook.' },
      { id: 'kind', label: 'Type', type: 'select', options: ['news', 'spotlight'],
        labels: { news: 'Chamber news', spotlight: 'Member spotlight' } },
      { id: 'date', label: 'Date', type: 'date', required: true },
      { id: 'summary', label: 'One sentence', type: 'textarea', required: true,
        help: 'Shows in the list and in the preview when somebody shares it.' },
      { id: 'member', label: 'Which member', type: 'members', max: 1,
        help: 'For a spotlight. Links the post to their directory page.' },
      { id: 'body', label: 'The post', type: 'list', required: true,
        help: 'One paragraph per line. Leave a blank line between them if it helps you read it.' },
      { id: 'slug', label: 'Web address', type: 'text', required: true, advanced: true,
        derive: p => slug(p.title || ''),
        help: 'Filled in from the headline. The post lives at /news/this/. Do not change it after publishing.' }
    ]
  },

  {
    id: 'board',
    file: 'board.json',
    key: 'board',
    season: 'navy',
    title: 'Board of directors',
    blurb: 'Who is on the board, and the open positions.',
    note: 'Photos go in assets/board/ and are prepared with tools/board-photos.py. Ask for help with that part.',
    label: b => b.name,
    sub: b => [b.role, b.business].filter(Boolean).join(' · '),
    fields: [
      { id: 'name', label: 'Name', type: 'text', required: true },
      { id: 'role', label: 'Role', type: 'text', required: true,
        help: 'President, Treasurer, Director, and so on.' },
      { id: 'business', label: 'Business', type: 'text',
        help: 'Or "Community member" for somebody not representing a business.' },
      { id: 'member', label: 'Their chamber listing', type: 'members', max: 1,
        help: 'If their business is a member, their name links to its directory page.' },
      { id: 'photo', label: 'Photo file', type: 'text',
        help: 'The filename in assets/board/ without .webp, for example shawn. Blank shows their initial.' },
      { id: 'vacant', label: 'This position is open', type: 'check',
        help: 'Shows as a dashed card. Leaving a vacancy visible is how it gets filled.' }
    ]
  },

  {
    id: 'referrals',
    file: 'referrals.json',
    key: 'referrals',
    season: 'winter',
    title: 'Who to call',
    blurb: 'The members the chamber names when somebody asks who to use.',
    note: 'Referral exclusivity is a paid benefit. Who gets named here is a board decision, not an administrative one.',
    label: r => r.need,
    sub: r => r.gap ? 'Nobody in membership' : `${(r.members || []).length} named`,
    fields: [
      { id: 'need', label: 'The situation', type: 'text', required: true,
        help: 'Write it the way a member would say it. "I need to check my coverage", not "Insurance".' },
      { id: 'members', label: 'Who gets named', type: 'members',
        help: 'In the order you want them shown.' },
      { id: 'gap', label: 'The chamber has nobody for this', type: 'check',
        help: 'Says so plainly on the page. Better than pointing someone at nobody, and it doubles as a recruiting line.' },
      { id: 'note', label: 'What to expect', type: 'textarea' },
      { id: 'id', label: 'Reference', type: 'text', required: true, advanced: true,
        derive: r => slug(r.need || ''),
        help: 'Filled in for you.' }
    ]
  },
  /* ---------- website wording ------------------------------------------- */

  {
    id: 'blocks',
    group: 'wording',
    file: 'text.json',
    key: 'blocks',
    season: 'navy',
    fixed: true,
    title: 'Page text',
    blurb: 'Headlines, intros and paragraphs on the home, About, Membership, Resources, Get involved and Privacy pages.',
    note: 'Each entry is one piece of text on one page. Change the words and save. The page updates in about a minute.',
    label: b => `${b.page}: ${b.label}`,
    sub: b => String(b.text || '').replace(/\s+/g, ' ').slice(0, 90),
    fields: [
      { id: 'text', label: 'Wording', type: 'textarea', required: true, helpFrom: 'help',
        extraHelp: 'To make a link, write [the words](the address). A blank line starts a new paragraph.' }
    ]
  },

  {
    id: 'faq',
    group: 'wording',
    file: 'faq.json',
    key: 'faq',
    season: 'sun',
    reorder: true,
    title: 'Questions and answers',
    blurb: 'The questions on the About page and the Membership page.',
    note: 'Questions show in this order. Use Up to move one higher.',
    label: f => f.q || 'New question',
    sub: f => f.page === 'membership' ? 'Membership page' : 'About page',
    fields: [
      { id: 'q', label: 'Question', type: 'text', required: true },
      { id: 'a', label: 'Answer', type: 'textarea', required: true, help: 'To make a link, write [the words](the address). A blank line starts a new paragraph.' },
      { id: 'page', label: 'Shows on', type: 'select', required: true, options: ['about', 'membership'],
        labels: { about: 'About page', membership: 'Membership page' } }
    ]
  },

  {
    id: 'doors',
    group: 'wording',
    file: 'text.json',
    key: 'doors',
    season: 'spring',
    fixed: true,
    title: 'Home page boxes',
    blurb: 'The four boxes under the video on the home page.',
    label: d => d.title,
    sub: d => d.href,
    fields: [
      { id: 'title', label: 'Heading', type: 'text', required: true },
      { id: 'blurb', label: 'Sentence', type: 'textarea', required: true, help: 'One sentence. Say what is behind the box, not what it is called.' },
      { id: 'href', label: 'Goes to', type: 'text', required: true, advanced: true },
      { id: 'season', label: 'Color', type: 'select', options: ['sun', 'autumn', 'spring', 'winter'], labels: { sun: 'Orange', autumn: 'Brown', spring: 'Green', winter: 'Blue' }, help: 'Cosmetic.' }
    ]
  },

  {
    id: 'reasons',
    group: 'wording',
    file: 'text.json',
    key: 'reasons',
    season: 'autumn',
    reorder: true,
    title: 'Reasons to join',
    blurb: 'The boxes on the Membership page explaining why businesses join.',
    label: r => r.title || 'New reason',
    fields: [
      { id: 'title', label: 'Heading', type: 'text', required: true },
      { id: 'body', label: 'Text', type: 'textarea', required: true, help: 'To make a link, write [the words](the address). A blank line starts a new paragraph.' },
      { id: 'season', label: 'Color', type: 'select', options: ['sun', 'autumn', 'spring', 'winter'], labels: { sun: 'Orange', autumn: 'Brown', spring: 'Green', winter: 'Blue' }, help: 'Cosmetic.' }
    ]
  },

  {
    id: 'ways',
    group: 'wording',
    file: 'text.json',
    key: 'ways',
    season: 'sun',
    reorder: true,
    title: 'Ways to get involved',
    blurb: 'Committees, volunteering, sponsorship and board seats on the Get involved page.',
    label: w => w.title || 'New way',
    fields: [
      { id: 'title', label: 'Heading', type: 'text', required: true },
      { id: 'body', label: 'Text', type: 'textarea', required: true, help: 'To make a link, write [the words](the address). A blank line starts a new paragraph.' },
      { id: 'ask', label: 'What it takes', type: 'text', help: 'Shows as "What it takes:" and then this.' },
      { id: 'actionLabel', label: 'Button text', type: 'text', path: 'action.label' },
      { id: 'actionHref', label: 'Button link', type: 'text', path: 'action.href',
        help: 'A web address, or mailto:{EMAIL}?subject=Your%20subject to open an email to the chamber.' },
      { id: 'season', label: 'Color', type: 'select', options: ['sun', 'autumn', 'spring', 'winter'], labels: { sun: 'Orange', autumn: 'Brown', spring: 'Green', winter: 'Blue' }, help: 'Cosmetic.' }
    ]
  },

  {
    id: 'resourceSections',
    group: 'wording',
    file: 'resources.json',
    key: 'sections',
    season: 'winter',
    fixed: true,
    title: 'Resource sections',
    blurb: 'The five sections of the Business resources page: their names and intros.',
    note: 'The links inside each section are under Resource links.',
    label: g => g.label,
    sub: g => g.blurb,
    fields: [
      { id: 'label', label: 'Section name', type: 'text', required: true },
      { id: 'blurb', label: 'One sentence', type: 'textarea', required: true, help: 'Shows on the card before anyone clicks.' },
      { id: 'intro', label: 'Intro paragraph', type: 'textarea', help: 'At the top of the section\u2019s own page. ' + 'To make a link, write [the words](the address). A blank line starts a new paragraph.' },
      { id: 'season', label: 'Color', type: 'select', options: ['sun', 'autumn', 'spring', 'winter'], labels: { sun: 'Orange', autumn: 'Brown', spring: 'Green', winter: 'Blue' }, help: 'Cosmetic.' }
    ]
  },

  {
    id: 'resourceLinks',
    group: 'wording',
    file: 'resources.json',
    key: 'links',
    season: 'winter',
    reorder: true,
    title: 'Resource links',
    blurb: 'Every link on the Business resources pages, with the sentence under it.',
    note: 'Links show in this order within their section.',
    label: l => l.label || 'New link',
    sub: l => l.section,
    fields: [
      { id: 'label', label: 'Link text', type: 'text', required: true },
      { id: 'href', label: 'Address', type: 'text', required: true, help: 'The full web address, starting https://. A page on this site can start with /.' },
      { id: 'note', label: 'What it is for', type: 'textarea', help: 'One or two sentences. Say who it helps.' },
      { id: 'section', label: 'Section', type: 'select', from: 'sections', required: true }
    ]
  },

  {
    id: 'privacy',
    group: 'wording',
    file: 'privacy.json',
    key: 'privacy',
    season: 'navy',
    reorder: true,
    title: 'Privacy policy',
    blurb: 'The sections of the privacy policy.',
    note: 'After changing the policy, change "Last updated" under Page text, Privacy.',
    label: p => p.title || 'New section',
    fields: [
      { id: 'title', label: 'Heading', type: 'text', required: true },
      { id: 'body', label: 'Text', type: 'textarea', required: true, help: 'To make a link, write [the words](the address). A blank line starts a new paragraph.' }
    ]
  },

  {
    id: 'applications',
    group: 'wording',
    file: 'settings.json',
    key: 'applications',
    season: 'autumn',
    fixed: true,
    title: 'Membership applications',
    blurb: 'Hold the join form until a date, and what people see until then.',
    label: a => a.label,
    sub: a => a.opens ? `Opens ${a.opens}` : 'Open',
    fields: [
      { id: 'opens', label: 'Applications open on', type: 'date',
        help: 'Until this date the Join page shows the message below instead of the form. The form comes back by itself on the day. Clear the date to open applications now.' },
      { id: 'closedTitle', label: 'Heading while closed', type: 'text' },
      { id: 'closedText', label: 'Message while closed', type: 'textarea', help: 'To make a link, write [the words](the address). A blank line starts a new paragraph.' }
    ]
  }
];
