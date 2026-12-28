/* ==========================================================================
   POLK CITY AREA CHAMBER OF COMMERCE
   BUSINESS POLICY CENTER, CONTENT FILE

   This is the only file you need to edit to update the site.
   You do not need to touch index.html, styles.css, or app.js.

   HOW TO UPDATE
   1. Change reviewedOn below to today's date.
   2. Add, edit, or delete entries in the ENTRIES list.
   3. Save. If you are using GitHub, commit the change.
      The site rebuilds itself within about a minute.

   WRITING RULES FOR THIS PAGE
   - Write for a busy shop owner, not a lawyer.
   - Short sentences. One idea each.
   - If you have to use a technical word, add it to the GLOSSARY below.
   - No dashes in the middle of sentences. Use a period and start again.

   RULES THAT WILL SAVE YOU A HEADACHE
   - Every entry needs a unique "id". Use lowercase words with dashes.
     The id becomes the entry's web address, so it is how you link
     straight to one item from Facebook or an email.
   - Once an entry is published, do not change its id. That would break
     any link already shared.
   - Keep quotes balanced. If the page goes blank after an edit, you have
     almost certainly got a stray quote or a missing comma.
   ========================================================================== */

const SITE = {
  title: 'Business Policy Center',
  org: 'Polk City Area Chamber of Commerce',
  intro:
    'New laws, grants, taxes, and local decisions that affect businesses here. Each one is explained in plain language, with links so you can check it yourself.',
  reviewedOn: 'December 28, 2026',
  reviewedOnISO: '2026-12-28',

  /* Set this to whatever reviewedOnISO used to be, each time you review.
     Anything added or updated after this date gets a "New" or "Updated"
     badge and shows in the What's new list on the home page.
     Leave it empty on the very first launch, when everything is new. */
  previousReviewISO: '2026-10-12',

  /* The same date written the way a person reads it. Shows up as
     "What changed since August 1, 2026" on the home page. */
  previousReviewLabel: 'October 12, 2026',

  cadence: 'Reviewed monthly',
  contactEmail: 'admin@polkcitychamber.com',
  chamberUrl: '/',
};

/* Topic filters. Keep this list short. Four or five is the limit before
   people stop reading them. Each "id" must match the topics used in entries. */
const TOPICS = [
  { id: 'money', label: 'Money and grants' },
  { id: 'tax', label: 'Taxes and property' },
  { id: 'workforce', label: 'Hiring and staff' },
  { id: 'development', label: 'Growth and building' },
  { id: 'elections', label: 'Elections' },
];

/* The lookup tools at the top of the page. */
const TOOLS = [
  {
    title: 'Who represents me?',
    blurb: 'Type in your address. It shows your state senator and state representative, with phone and email.',
    url: 'https://www.legis.iowa.gov/legislators/find',
  },
  {
    title: 'Email any lawmaker',
    blurb: 'The full contact list for the Iowa Legislature.',
    url: 'https://www.legis.iowa.gov/legislators/informationOnLegislators/allLegislators',
  },
  {
    title: 'Register to vote',
    blurb: 'Register online with an Iowa license or ID. You can also check that you are still registered.',
    url: 'https://www.polkcountyiowa.gov/county-auditor/election/registerupdate-registration/',
  },
  {
    title: 'Where do I vote?',
    blurb: 'The official polling place lookup. Polls are open 7 a.m. to 8 p.m.',
    url: 'https://sos.iowa.gov/voters/find-my-precinctpolling-place',
  },
  {
    title: 'What district am I in?',
    blurb: 'Maps showing which voting districts cover your address.',
    url: 'https://www.polkcountyiowa.gov/county-auditor/election/election-maps/',
  },
  {
    title: 'Polk County elections office',
    blurb: 'Election dates, absentee ballots, who is running, and official results.',
    url: 'https://www.polkcountyiowa.gov/county-auditor/election/',
  },
  {
    title: 'Every new Iowa law',
    blurb: 'The official state list of bills that passed, with the dates they take effect.',
    url: 'https://www.legis.iowa.gov/law/statutory/acts/enrolledBills',
  },
  {
    title: 'Chamber business resources',
    blurb: 'Our list of places that help with funding, licensing, and business advice.',
    url: '/resources/',
  },
];

/* The three groups entries fall into. */
/* The four sections of the site. Each becomes its own page.
   "nav" is the short label in the top menu.
   "season" ties the section to a color from the chamber logo.
   "blurb" is what shows on the home page card. */
const GROUPS = [
  {
    id: 'grants',
    nav: 'Grants',
    season: 'sun',
    title: 'Money you can go after',
    blurb: 'Grants, loans, and free help a Polk City area business can actually apply for, with straight talk about who qualifies.',
    lede: 'Each entry says who qualifies, because most of these are not open to everybody. Deadlines move, so always check the source link before you plan around a date.',
  },
  {
    id: 'ballot',
    nav: 'Results',
    season: 'winter',

    /* Rewritten December 28, 2026 with the November 3 results. The id stays
       'ballot' so links already shared keep working. For the next election,
       add back badge, expires, and expiredNote so the section warns people
       once it goes stale. */

    title: 'Who represents you now',
    blurb: 'The November 3 results for every race that covers Polk City, what happened with the tax amendment, and what the new lineup means for business.',
    lede: 'The election is over. These entries cover who won and why it matters for a local business. The chamber does not take sides. We report the results and what they change.',
  },
  {
    id: 'tax',
    nav: 'Taxes',
    season: 'navy',
    title: 'Taxes',
    blurb: 'What changed in federal and Iowa tax rules, what it means for equipment and deductions, and where to get real answers.',
    lede: 'The chamber does not give tax advice and nothing here is tax advice. What this section does is tell you what changed and what to ask your accountant about, so you go into that conversation knowing which questions to raise.',
  },
  {
    id: 'law',
    nav: 'New laws',
    season: 'spring',
    title: 'New laws',
    blurb: 'What changed at the Statehouse in 2026, what is coming in the 2027 session, and what it does to your taxes, your hiring, and your paperwork.',
    lede: 'The next session starts January 11, 2027. The first entry covers what to watch. The rest passed in 2026 and are now law.',
  },
  {
    id: 'local',
    nav: 'Polk City',
    season: 'autumn',
    title: 'Happening in Polk City',
    blurb: 'City and county decisions that touch local businesses directly. This is the part that changes the most.',
    lede: 'Projects, funding, and priorities worth watching close to home.',
  },
];

/* Plain definitions for words that are hard to avoid.
   Add to this whenever you use a term a member might not know. */
const GLOSSARY = [
  {
    term: 'TIF',
    def: 'Tax increment financing. A city helps pay for a new development, then pays itself back out of the extra property tax the finished project generates. It is one of the main tools small cities use to get commercial projects built.',
  },
  {
    term: 'Rollback',
    def: 'The share of your property value that actually gets taxed. If your building is worth $200,000 and the rollback is 90%, you are taxed on $180,000.',
  },
  {
    term: 'Homestead exemption',
    def: 'A discount on property taxes for the home you live in. It does not apply to commercial property.',
  },
  {
    term: 'General fund',
    def: 'The main city checking account. It pays for police, streets, parks, and staff.',
    },
  {
    term: 'CDBG',
    def: 'Community Development Block Grant. Federal money passed down through the county for things like sidewalks, utilities, and accessibility work.',
  },
  {
    term: '28E agreement',
    def: 'A contract between two or more Iowa governments to share a service. Polk City uses one for regional water.',
  },
  {
    term: 'Match, or cost share',
    def: 'Money you have to put in yourself to unlock grant money. A 1 to 1 match means for every dollar the grant gives you, you spend a dollar of your own.',
  },
  {
    term: 'Reimbursement grant',
    def: 'You pay for the work first, then send receipts and get paid back. Important to know, because it means you need the cash up front.',
  },
  {
    term: 'Pass-through business',
    def: 'A sole proprietorship, LLC, partnership, or S corporation. The business itself does not pay income tax. The profit passes through to your personal return and you pay it there. Most Polk City businesses are pass-throughs.',
  },
  {
    term: 'Depreciation',
    def: 'Deducting the cost of something expensive a little at a time over several years, instead of all at once. Full expensing means you get to skip that and take it all in year one.',
  },
  {
    term: 'Placed in service',
    def: 'The date equipment is installed and ready to use, which is what tax deadlines run on. Not the date you ordered it or paid for it. A machine still in the crate on December 31 does not count for that year.',
  },
  {
    term: 'Divided government',
    def: 'When one party holds the governor\'s office and the other holds the Legislature. Starting in January 2027, Iowa has a Democratic governor and a Republican House and Senate.',
  },
  {
    term: 'Veto override',
    def: 'A vote by the Legislature to pass a bill the governor rejected. In Iowa it takes two thirds of each chamber: 67 of 100 in the House and 34 of 50 in the Senate.',
  },
  {
    term: 'Open seat',
    def: 'A race with no incumbent, because the current officeholder retired or is running for something else. Open seats are usually closer, and the winner arrives with no fixed positions on local issues.',
  },
  {
    term: 'Retention election',
    def: 'A yes or no vote on whether a sitting judge keeps the job. There is no opponent. You are only voting to keep them or not.',
  },
];

/* ==========================================================================
   MEMBER REFERRALS

   Chamber members who do a particular kind of work, shown inside the entry
   where someone is most likely to need them. This is the referral benefit
   in practice: a member gets named at the exact moment a question comes up.

   THREE RULES. These are not suggestions.

   1. ALL OR NONE. If you list one accountant, you list every member who
      does that work. Picking favorites is how a chamber loses members.
      If you are not willing to list all of them, list none and point at
      the full directory instead.

   2. ALPHABETICAL, ALWAYS. The list renders in the order you type it, so
      type it alphabetically. Do not order by tier, by who asked, or by
      who you like. Someone will notice.

   3. UPDATE IT WHEN MEMBERSHIP CHANGES. A member who joins and does not
      get added has a real complaint. A member who lapses and stays listed
      is worse, because the chamber is now vouching for a non-member.

   Leave a list empty and nothing renders. That is the safe default, and
   it is where this ships until the board approves the names.
   ========================================================================== */

const MEMBER_REFERRALS = {
  /* No accountants or CPAs are chamber members as of the December 2026
     review. Every listing in the directory was checked. The three financial
     services members do wealth management and insurance, not tax
     preparation, so listing them here would send people to the wrong kind
     of professional.

     Leave this empty until an accounting firm joins. Then add them here and
     the block appears automatically. */
  accounting: {
    heading: 'Chamber members who do this work',
    members: [],
  },

  banking: {
    heading: 'Chamber member banks',
    members: [
      { name: 'Grinnell State Bank', url: 'https://www.grinnell.bank', phone: '515-984-6211' },
      { name: 'Home State Bank', url: 'https://www.hsbankiowa.com', phone: '515-329-8801' },
      { name: 'Luana Savings Bank', url: 'https://www.luanasavingsbank.com', phone: '515-984-7100' },
    ],
  },

  hr: {
    heading: 'Chamber members who do this work',
    members: [
      { name: 'HR Approach', phone: '515-208-0190' },
    ],
  },

  childcare: {
    heading: 'Chamber member child care providers',
    members: [
      { name: 'Yellow Brick Road Early Childhood Development Center', url: 'https://www.ybrecdc.org', phone: '515-984-6147' },
    ],
  },
};

/* ==========================================================================
   ENTRIES

   Template for a new entry. Copy this, fill it in, paste it into the list:

   {
     id: 'short-unique-name',
     group: 'law',                 // law, money, ballot, or local
     added: '2026-09-01',          // the date you added it. Drives the New badge.
     updated: '2026-10-01',        // optional. Only when you rewrite an existing item.
     archived: false,              // optional. See ARCHIVING below.
     referrals: 'accounting',      // optional. Shows the member list of that name.
     topics: ['tax'],              // one or more topic ids
     title: 'Headline in plain words',
     meta: 'Bill number, date, status',
     plain: 'One sentence a member can understand without opening the entry.',
     body: `<p>What happened.</p>`,
     matters: {
       heading: 'What this means for you',
       html: `<p>Why a local business owner should care.</p>`,
     },
     sources: [
       { label: 'What the link says', publisher: 'Who published it', url: 'https://...' },
     ],
   },

   ARCHIVING, AND WHY YOU SHOULD NEVER DELETE AN ENTRY

   Once you have shared a link to an entry on Facebook or in an email, that
   link needs to keep working forever. Deleting the entry breaks it, exactly
   the same way renaming the id would.

   So when something is no longer current, do not delete it. Add:

       archived: true,

   The entry then disappears from its section, from the counts, and from
   search, but the link still works. Anyone who follows an old link sees the
   item with a clear notice that it is no longer current. Archived items are
   also listed together on the Words and Sources page.
   ========================================================================== */

const ENTRIES = [
  {
    id: 'tax-january-deadlines-2027',
    group: 'tax',
    added: '2026-12-28',
    referrals: 'accounting',
    topics: ['tax', 'workforce'],
    title: 'January paperwork: W-2s, 1099s, and the new mileage rate',
    meta: 'W-2s and 1099-NECs are due Monday, February 1, 2027',
    plain: 'You now send a contractor a 1099 only if you paid them $2,000 or more in 2026. It used to be $600. The 2027 mileage rate is 76.5 cents.',
    body: `
      <ul>
        <li><strong>The 1099 cutoff went up.</strong> For payments made in 2026, you file a 1099-NEC for a contractor you paid $2,000 or more. The old cutoff was $600.</li>
        <li><strong>The deadline is Monday, February 1, 2027.</strong> The usual date, January 31, is a Sunday. That covers W-2s for employees and 1099-NECs for contractors. The copy to the person and the copy to the government are both due that day.</li>
        <li><strong>Mileage for 2027 is 76.5 cents a mile</strong> for business driving, starting January 1. The IRS announced it December 28.</li>
        <li><strong>Mileage for 2026 has two rates.</strong> Use 72.5 cents for January through June and 76 cents for July through December. Your log needs dates for this to work.</li>
        <li><strong>Paying Iowa late costs 9% a year in 2027.</strong> That is the interest rate the state charges on overdue tax.</li>
      </ul>`,
    matters: {
      heading: 'What to do this week',
      html: `
        <p>Pull a list of every contractor you paid in 2026 and what you paid them. Get a W-9 from anyone at $2,000 or more who has not given you one. That is the step that holds people up in late January.</p>
        <p>The contractor still owes tax on smaller amounts. The higher cutoff only changes whether you have to send the form.</p>
        <p>If you pay employees back for driving at the IRS rate, update it for trips starting January 1.</p>`,
    },
    sources: [
      { label: '2027 standard mileage rates', publisher: 'IRS', url: 'https://www.irs.gov/newsroom/irs-sets-an-increase-in-the-business-standard-mileage-rate-to-76-point-5-cents-per-mile-for-2027' },
      { label: 'Both 2026 mileage rates', publisher: 'IRS', url: 'https://www.irs.gov/tax-professionals/standard-mileage-rates' },
      { label: 'Instructions for Forms 1099-MISC and 1099-NEC', publisher: 'IRS', url: 'https://www.irs.gov/instructions/i1099mec' },
      { label: '2027 interest rate on overdue tax', publisher: 'Iowa Department of Revenue', url: 'https://revenue.iowa.gov/news/2026-10-23/idr-announces-2027-interest-rates' },
    ],
  },

  {
    id: 'tax-federal-changes',
    group: 'tax',
    added: '2026-09-01',
    updated: '2026-10-12',
    topics: ['tax', 'money'],
    title: 'Federal tax rules changed a lot, mostly in small business favor',
    meta: 'One Big Beautiful Bill Act, signed July 4, 2025',
    plain: 'The biggest change: if you buy equipment, you can usually deduct the whole cost the year you buy it instead of spreading it over years. Several other business breaks were made permanent.',
    body: `
      <p>A federal tax law signed in July 2025 rewrote several rules that matter to small businesses. Most took effect for the 2025 tax year, with more kicking in for 2026. The short version of what changed:</p>
      <ul>
        <li><strong>Full expensing of equipment came back.</strong> You can deduct 100% of the cost of qualifying equipment in the year you put it into service, rather than a little each year. This was in the middle of being phased out. It was restored permanently for property bought after January 19, 2025.</li>
        <li><strong>The Section 179 limits went way up.</strong> This is the other way to write off equipment immediately. The ceiling is far above anything a typical Polk City business would hit, which effectively means the limit is no longer the constraint.</li>
        <li><strong>The pass-through deduction was made permanent.</strong> If you file as a sole proprietor, LLC, partnership, or S corp, this is the deduction on your business income that was set to expire at the end of 2025. It did not expire. Starting in 2026, there is also a new minimum deduction of $400 if you have at least $1,000 of qualified business income from a business you actively work in.</li>
        <li><strong>Research costs done in the U.S. are deductible again in the year you spend them</strong>, rather than spread over five years. Research done outside the U.S. is still spread over 15 years. Relevant if you develop products or software.</li>
        <li><strong>Meals you provide to employees for your own convenience are no longer deductible</strong> starting in 2026. They used to be half deductible. This is one of the few changes that goes the wrong way.</li>
      </ul>`,
    matters: {
      heading: 'What to actually do with this',
      html: `
        <p>Do not try to apply any of this yourself from a web page. Take this list to your accountant and ask which ones apply to your entity type and your numbers. That conversation is worth having in January, not in March.</p>
        <p>One honest warning about researching this online. While putting this page together we found accounting firm blog posts giving flatly contradictory figures for the same year, including wrong deduction percentages and outdated limits. Some appear to be describing the old law. If a number matters to your decision, get it from the IRS or from your own CPA, not from a search result.</p>`,
    },
    sources: [
      { label: 'Small business and self-employed tax center', publisher: 'IRS', url: 'https://www.irs.gov/businesses/small-businesses-self-employed' },
      { label: 'How to depreciate property, Publication 946', publisher: 'IRS', url: 'https://www.irs.gov/publications/p946' },
      { label: 'Free counseling on business finances', publisher: "America's SBDC Iowa", url: 'https://iowasbdc.org/' },
    ],
  },

  {
    id: 'tax-equipment-vehicles',
    group: 'tax',
    added: '2026-09-01',
    updated: '2026-12-28',
    topics: ['tax', 'money', 'development'],
    title: 'Buying equipment or a work vehicle? Timing matters right now.',
    meta: 'Section 179 and bonus depreciation',
    plain: 'Full first-year write-off is now permanent for most equipment bought after January 19, 2025. If a purchase is coming anyway, the year you make it can still change which tax bill it lowers.',
    body: `
      <p>There are two ways to deduct the cost of equipment up front, and they work together. Your accountant will pick the combination. What you need to know as an owner:</p>
      <ul>
        <li><strong>100% is now permanent.</strong> The 2025 law made full first-year write-off permanent for qualifying property bought after January 19, 2025. There is no phase-down scheduled. Timing still matters because it decides which tax year gets the deduction.</li>
        <li><strong>"Placed in service" is the deadline, not "ordered."</strong> Equipment sitting in a crate on December 31 does not count for 2026. It has to be installed and ready to use. If yours will not be, the deduction moves to 2027.</li>
        <li><strong>Vehicles are their own mess.</strong> SUVs in the common weight range are capped at a much lower amount than other equipment. Pickups with a long cargo bed and cargo vans without rear seating generally are not. The weight rating on the sticker inside your driver's door is what decides it.</li>
        <li><strong>You need more than half business use</strong> for the vehicle to qualify at all, and your deduction is reduced to the business percentage.</li>
        <li><strong>Section 179 cannot create a loss.</strong> It is capped at your business income. Anything unused carries forward.</li>
      </ul>`,
    matters: {
      heading: 'The practical version',
      html: `
        <p>If you were already planning to replace a truck, a mower, a walk-in cooler, a point of sale system, or shop equipment, ask your accountant which year it should land in, and whether the timing is worth real money. Sometimes it is a lot. Sometimes it is nothing, because you cannot use the deduction anyway.</p>
        <p>What you should not do is buy something you did not need in order to get a deduction. A write-off gives you back a fraction of what you spent. Spending $40,000 to save $9,000 is still spending $31,000.</p>`,
    },
    sources: [
      { label: 'About Form 4562, the form this gets claimed on', publisher: 'IRS', url: 'https://www.irs.gov/forms-pubs/about-form-4562' },
      { label: 'How to depreciate property, Publication 946', publisher: 'IRS', url: 'https://www.irs.gov/publications/p946' },
    ],
  },

  {
    id: 'tax-deductions-basics',
    group: 'tax',
    added: '2026-09-01',
    updated: '2026-10-12',
    topics: ['tax'],
    title: 'What actually counts as a business deduction',
    meta: 'The rule, and the three things people get wrong',
    plain: 'An expense has to be ordinary and necessary for your trade. Meals are half deductible, entertainment is not deductible at all, and missing paperwork is the top reason deductions get thrown out.',
    body: `
      <p>The underlying test has not changed. To be deductible, an expense must be <strong>ordinary</strong>, meaning common and accepted in your line of work, and <strong>necessary</strong>, meaning helpful and appropriate. A caterer buying a commercial mixer passes. The same caterer buying a boat for "client entertainment" does not.</p>
      <p>Three things people consistently get wrong:</p>
      <ul>
        <li><strong>Meals versus entertainment.</strong> A meal with a client is generally half deductible. Tickets to a game or a round of golf are not deductible at all, and have not been for years. If the meal happens at the entertainment event, keep it on a separate receipt.</li>
        <li><strong>Meals for your own staff.</strong> Food you provide to employees for your convenience lost its deduction starting in 2026. If you have been feeding a crew and deducting half of it, that changed.</li>
        <li><strong>Records written after the fact.</strong> The single most common reason a deduction gets disallowed is documentation created later. Mileage logs, receipts, and a note of the business purpose need to be kept as you go. A reconstructed log is weak evidence. For 2026 driving you also need dates, because the IRS mileage rate changed on July 1.</li>
      </ul>`,
    matters: {
      heading: 'Why this is on a chamber website',
      html: `
        <p>Not because we can tell you what to deduct. Because these three mistakes are common, cost real money, and are entirely avoidable with a habit rather than an expert.</p>
        <p>If you take one thing from this entry: set up a way to capture receipts and mileage the day they happen. A shoebox works. A phone app works. Doing it in March does not.</p>`,
    },
    sources: [
      { label: 'Deducting business expenses', publisher: 'IRS', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/deducting-business-expenses' },
      { label: 'Guide to business expense resources', publisher: 'IRS', url: 'https://www.irs.gov/forms-pubs/guide-to-business-expense-resources' },
    ],
  },

  {
    id: 'tax-iowa',
    group: 'tax',
    added: '2026-09-01',
    updated: '2026-12-28',
    topics: ['tax'],
    title: 'Iowa taxes: income, sales, and property',
    meta: 'State level',
    plain: 'Iowa income tax is a flat 3.8%. The window to protest your property assessment is April 2 to April 30. Voters also made future income tax increases harder to pass.',
    body: `
      <p><strong>Income tax.</strong> Iowa moved to a flat individual rate of 3.8%. For pass-through owners, your business income flows onto your personal return, so this rate is the one that hits you.</p>
      <p><strong>Sales tax and withholding.</strong> Registration, filing schedules, and permits all run through the Iowa Department of Revenue. Filing frequency depends on your volume and can change, so check your notices rather than assuming last year's schedule still applies.</p>
      <p><strong>Property tax.</strong> The 2026 overhaul is covered in the New Laws section. If you own a commercial building or apartments, read that one too.</p>
      <p><strong>The new amendment.</strong> Voters approved Amendment 1 on November 3. Raising income tax rates now takes two thirds of each chamber of the Legislature. See the Results section for details.</p>`,
    matters: {
      heading: 'Put these four dates in your calendar right now',
      html: `
        <p>The window to challenge your property assessment is the single most overlooked thing on this page. It is the one moment a business owner can directly push back on a tax bill, it comes once a year, and most people find out about it in June.</p>
        <ul>
          <li><strong>January 1.</strong> The assessment date. Whatever your property was worth that day is what the assessor is valuing, so that is the date your evidence has to speak to.</li>
          <li><strong>By April 1.</strong> Assessment notices go out, but only if your value changed. No notice does not mean no assessment.</li>
          <li><strong>April 2 to April 25.</strong> Informal review with the assessor. This is the easy path. You call, they often walk the property, and if they agree you are done. Free, and no formal filing. Go early. Late requests can get denied simply for lack of time to review them.</li>
          <li><strong>April 2 to April 30.</strong> Formal written protest to the Board of Review. This is the hard deadline. It only gets extended in counties under a disaster declaration, which happened in 17 Iowa counties in 2026, not Polk. If April 30 falls on a weekend, you get the next business day.</li>
        </ul>
        <p>One thing that trips people up: you must file with the Board of Review during that window to preserve any later appeal. If you skip it, you cannot go to the state appeal board or district court afterward.</p>
        <p>The test the assessor applies is simple. Could you sell the property for that number today? If yes, the value is probably right. If clearly not, you have a case, and comparable sales are the evidence that wins it.</p>`,
    },
    sources: [
      { label: 'How to appeal your assessment, with forms and deadlines', publisher: 'Polk County Assessor', url: 'https://www.polkcountyiowa.gov/county-assessor/appealing-your-assessment/' },
      { label: 'Business taxes, registration and filing', publisher: 'Iowa Department of Revenue', url: 'https://revenue.iowa.gov/taxes/file-my-taxes/business-taxes' },
      { label: 'What happens if you appeal past the Board of Review', publisher: 'Iowa Property Assessment Appeal Board', url: 'https://paab.iowa.gov/how-do-i-protest-local-board-review' },
    ],
  },

  {
    id: 'tax-where-to-get-help',
    group: 'tax',
    added: '2026-09-01',
    updated: '2026-10-12',
    referrals: 'accounting',
    topics: ['tax', 'money'],
    title: 'Where to get real answers, including free ones',
    meta: 'The chamber does not give tax advice',
    plain: 'Some of this help costs nothing. If you do not have an accountant, the SBDC and The Iowa Center will talk through your situation for free.',
    body: `
      <p>To be direct about it: the chamber cannot tell you what to deduct or how to file. The rules turn on your entity type, your income, and details of your situation that we do not know. Getting that wrong hurts you and it would hurt the chamber's credibility.</p>
      <p>What we can do is point you at people who can.</p>
      <ul>
        <li><strong>A CPA or enrolled agent.</strong> No accounting firm is currently a chamber member, so we cannot point you at one of our own. Ask other members who they use. That word of mouth is worth more than a directory listing anyway.</li>
        <li><strong>America's SBDC Iowa.</strong> Free one on one counseling, including financial and recordkeeping questions. They will not file your return, but they will help you understand your books.</li>
        <li><strong>The Iowa Center.</strong> Coaching and lending for owners who have trouble with conventional bank financing.</li>
        <li><strong>SCORE.</strong> Free mentoring from working and retired executives.</li>
        <li><strong>The IRS Small Business Tax Center.</strong> Free, authoritative, and better organized than people expect. When a website and the IRS disagree, the IRS is right.</li>
      </ul>`,
    matters: {
      heading: 'A word on tax scams',
      html: `
        <p>If someone contacts you promising a large refund or credit you have never heard of, treat it as a scam until proven otherwise. Employee retention credit fraud hit a lot of small businesses, and the ones who filed bad claims are the ones who had to pay it back with penalties.</p>
        <p>The IRS does not open contact by phone, text, or email demanding payment. If you get that call, hang up.</p>`,
    },
    sources: [
      { label: 'Small business and self-employed tax center', publisher: 'IRS', url: 'https://www.irs.gov/businesses/small-businesses-self-employed' },
      { label: 'Free business counseling', publisher: "America's SBDC Iowa", url: 'https://iowasbdc.org/' },
      { label: 'Coaching and small business loans', publisher: 'The Iowa Center', url: 'https://theiowacenter.org/' },
      { label: 'Recognize tax scams and fraud', publisher: 'IRS', url: 'https://www.irs.gov/newsroom/tax-scamsconsumer-alerts' },
    ],
  },

  {
    id: 'bills-returning-2027',
    group: 'law',
    added: '2026-09-01',
    updated: '2026-12-28',
    topics: ['tax', 'workforce', 'development'],
    title: 'What to watch when the session starts January 11',
    meta: '2027 legislative session. Nothing here is law yet.',
    plain: 'Property taxes and TIF are already back on the table. Right to repair, energy costs, and penny rounding died in 2026 and could return. The best time to speak up is before January 11.',
    body: `
      <p><strong>Already being talked about:</strong></p>
      <ul>
        <li><strong>Changes to the new property tax law.</strong> Democratic leaders want to revisit it this session, including the TIF limits. Republican leaders on the issue say it needs time to work first. Both sides have talked about taking another look at older TIF districts.</li>
        <li><strong>House Republican priorities.</strong> Released December 10. Tax breaks for homeowners and working families, a sales tax break aimed at rural housing, keeping graduates in Iowa, and rules for taxing and regulating data centers.</li>
        <li><strong>Wages.</strong> Gov.-elect Sand has proposed raising wages, and Democratic leaders say it is a priority.</li>
      </ul>
      <p><strong>Failed in 2026 and could come back:</strong></p>
      <ul>
        <li><strong>Right to repair.</strong> Would have required farm equipment makers to sell parts, tools, and software to independent repair shops and owners. It passed the House 70 to 18 and stalled in the Senate.</li>
        <li><strong>Energy costs.</strong> A package of changes to utility and energy rules for employers.</li>
        <li><strong>Penny rounding.</strong> Rounding cash transactions at the register.</li>
      </ul>`,
    matters: {
      heading: 'What this means for you',
      html: `
        <p>TIF is the one to watch in Polk City. It is how a small city makes the numbers work on a commercial project. Any change to those limits, in either direction, affects what gets built here.</p>
        <p>Once a bill is moving, your legislator has usually already picked a side. Ours are both new, so an early call goes further than usual. Tell the chamber too. Real examples from real members are what make the case.</p>`,
    },
    sources: [
      { label: 'Lawmakers split on changing the property tax law', publisher: "N'West Iowa Review", url: 'https://www.nwestiowa.com/sentinel/iowa-lawmakers-diverge-let-tax-policy-settle-or-figure-out-tweaks-this-session/article_ef9351d4-e91b-47ea-81b2-90405270e459.html' },
      { label: 'Both parties on older TIF districts', publisher: 'Yahoo News', url: 'https://www.yahoo.com/news/politics/articles/iowa-lawmakers-consider-further-property-230200015.html' },
      { label: 'House Republican agenda for 2027', publisher: 'KTIV', url: 'https://www.ktiv.com/2026/12/10/iowa-house-republicans-unveil-2027-legislative-agenda/' },
      { label: 'What the new law means for small town budgets', publisher: 'Iowa Public Radio', url: 'https://www.iowapublicradio.org/state-government-news/2026-12-03/iowas-property-tax-small-town-budgets-2027-legislative-session' },
      { label: 'Right to repair vote in the House', publisher: 'Iowa Public Radio', url: 'https://www.iowapublicradio.org/state-government-news/2026-04-28/right-to-repair-farm-equipment-bill-passes-iowa-house' },
      { label: 'Bills that did not make it in 2026', publisher: 'NFIB Iowa', url: 'https://www.nfib.com/news/news/the-iowa-legislative-session-recap/' },
      { label: 'Find and contact your legislators', publisher: 'Iowa Legislature', url: 'https://www.legis.iowa.gov/legislators/find' },
    ],
  },

  {
    id: 'property-tax-sf2472',
    group: 'law',
    added: '2026-09-01',
    updated: '2026-10-12',
    topics: ['tax', 'development'],
    title: 'Property taxes are going down. City budgets are getting capped.',
    meta: 'Senate File 2472, signed May 18, 2026, now law',
    plain: 'Your property tax bill should ease. But the city now has a strict limit on how fast its income can grow, and fewer tools to attract new businesses.',
    body: `
      <p>The state expects this law to cut property taxes by about $4.2 billion over six years. Here is what it actually does.</p>
      <ul>
        <li>Cities and counties can only grow property tax collections on existing property by 2% a year, starting with budgets for July 2027. Taxes on new construction are added on top and do not count against the cap. A few things are exempt, including school funding and some special levies. County hospitals get 4%. The bus system and emergency management get 3%.</li>
        <li>Starting July 2027, cities and counties cannot keep more than 35% of their yearly spending in savings. Highly rated borrowers are exempt.</li>
        <li>Homeowners get a new discount of 10% off their taxable value, up to $20,000. This does not apply to commercial property.</li>
        <li>Apartment buildings become their own tax category with the January 2027 assessment. Their taxable value will be set 3 points higher than houses in 2027 and 6 points higher after that.</li>
        <li>New TIF districts are capped at 23 years. Existing TIF districts with no end date can keep only 60% of the money after 20 years, and cannot take on new debt while over that limit.</li>
        <li>The Business Property Tax Credit stays at $150,000. But the $125 million the state used to send cities to make up the difference now goes into a state fund instead.</li>
      </ul>`,
    matters: {
      heading: 'What this means in Polk City',
      html: `
        <p>About 90% of our property tax base is houses. Only about 10% is businesses. The city council has said its number one goal is bringing in more commercial development, so homeowners are not carrying so much of the load.</p>
        <p>Now here is the tension. The 2% cap applies to taxes on existing property. Taxes on new houses and buildings are added on top, so growth still brings in money. But every existing home's share is capped, while costs for streets, water, and police keep rising. If those costs rise faster than 2%, something has to give. Usually that shows up as slower projects, thinner services, or new fees.</p>
        <p>The TIF change matters even more. TIF is how a small city makes the numbers work on a commercial project. Capping new districts at 23 years makes some of those deals harder to close. That is a direct hit to the exact goal the city is chasing.</p>
        <p>If you own an apartment building or a mixed use building, your taxes start going up with the 2027 assessment, which hits bills due in fall 2028. Worth mentioning to your accountant before you set next year's budget.</p>`,
    },
    sources: [
      { label: 'A clear breakdown of what the law changes', publisher: 'Iowa Capital Dispatch', url: 'https://iowacapitaldispatch.com/2026/05/18/gov-kim-reynolds-signs-property-tax-law-projected-to-save-4-2-billion-over-6-years/' },
      { label: 'Session recap written for small business owners', publisher: 'NFIB Iowa', url: 'https://www.nfib.com/news/news/the-iowa-legislative-session-recap/' },
      { label: "The governor's statement when she signed it", publisher: 'Office of the Governor', url: 'https://governor.iowa.gov/press-release/2026-05-19/gov-reynolds-signs-property-tax-relief-bill-other-bills-law' },
      { label: 'News coverage of the signing and the debate', publisher: 'The Gazette', url: 'https://www.thegazette.com/news/state/gov-kim-reynolds-signs-iowa-property-tax-reform-bill-into-law/article_4a1970f1-0cfa-497c-8f96-b557eae835c7.html' },
    ],
  },

  {
    id: 'business-court-sf639',
    group: 'law',
    added: '2026-09-01',
    updated: '2026-10-12',
    topics: ['development'],
    title: 'Iowa now has a court just for big business lawsuits',
    meta: 'Senate File 639, in effect since September 1, 2026',
    plain: 'Two judges now handle large business disputes. It only applies to cases seeking $200,000 or more, or cases mainly asking a judge to order someone to do or stop doing something. Most small businesses will never see it.',
    body: `
      <p>Two judges, Jeffrey Bert and David Nelmark, are set aside to handle complicated business lawsuits. The court opened September 1, 2026. To qualify, a case has to seek at least $200,000 in damages, or mainly ask the court for an order instead of money.</p>
      <p>The kinds of cases it covers include contract fights, fraud, technology and patent licensing, trade secrets, non-compete agreements, commercial real estate disputes, and shareholder cases.</p>`,
    matters: {
      heading: 'What this means for you',
      html: `<p>For most Main Street businesses, nothing changes. The dollar threshold is too high. It matters if you are signing a large contract, a franchise deal, or a big commercial lease. Knowing a dispute would get resolved faster changes whether a fight is worth having. Most relevant to construction, development, and larger manufacturers.</p>`,
    },
    sources: [
      { label: 'The law as passed', publisher: 'Iowa Legislature', url: 'https://www.legis.iowa.gov/docs/publications/LGE/91/SF639.pdf' },
      { label: 'The two judges appointed to the business court', publisher: 'Iowa Judicial Branch', url: 'https://www.iowacourts.gov/announcements/chief-justice-christensen-appoints-judge-jeffrey-d-bert-and-judge-david-nelmark-to-serve-exclusivel' },
    ],
  },

  {
    id: 'faster-filings-sf629',
    group: 'law',
    added: '2026-09-01',
    updated: '2026-10-12',
    topics: ['development'],
    title: 'You can now pay for rush service on state business filings',
    meta: 'Senate File 629, effective July 1, 2026',
    plain: 'If you need an LLC or other business filing done fast, you can now pay extra for rush service, as quick as one hour.',
    body: `<p>The Secretary of State now offers paid rush service on business filings: one hour ($200), same day ($125), two days ($50), or five days ($15), on top of the regular fee. You also get written confirmation when it is filed. Regular processing did not change.</p>`,
    matters: {
      heading: 'What this means for you',
      html: `<p>Small, but useful. If you are starting an LLC, closing a sale, or up against a bank deadline, you can now buy your way to a faster filing instead of waiting in line.</p>`,
    },
    sources: [
      { label: 'New laws taking effect this summer and fall', publisher: 'NFIB Iowa', url: 'https://www.nfib.com/news/news/a-strong-season-for-iowa-small-business/' },
      { label: 'File with the Iowa Secretary of State', publisher: 'sos.iowa.gov', url: 'https://sos.iowa.gov/business-services' },
    ],
  },

  {
    id: 'child-care-hf2514',
    group: 'law',
    added: '2026-09-01',
    updated: '2026-10-12',
    referrals: 'childcare',
    topics: ['workforce'],
    title: 'Child care workers can now get child care help, permanently',
    meta: 'House File 2514, effective July 1, 2026',
    plain: 'A program that helps daycare staff afford their own child care is now permanent. That should mean more open daycare spots locally, which makes it easier for you to hire.',
    body: `<p>Since 2023 this had been a temporary pilot program. It is now permanent. People who work in child care can get state child care assistance no matter what they earn, as long as they work at least 32 hours a week in child care.</p>`,
    matters: {
      heading: 'What this means for you',
      html: `<p>Think of this as a hiring issue, not a social program. Daycares here are short staffed, which means fewer open spots, which means parents cannot take shifts. Helping daycares keep employees opens up spots for everyone else's workers. If you run a daycare or are thinking about opening one, this changes your staffing math directly.</p>`,
    },
    sources: [
      { label: 'What passed and what failed this session', publisher: 'Iowa Capital Dispatch', url: 'https://iowacapitaldispatch.com/2026/05/04/the-2026-legislative-session-is-over-heres-what-passed-failed-and-what-is-already-iowa-law/' },
    ],
  },

  {
    id: 'startup-investment-sf2453',
    group: 'law',
    added: '2026-09-01',
    updated: '2026-10-12',
    topics: ['development'],
    title: 'State universities have to invest in startups built on their research',
    meta: 'Senate File 2453, must comply by July 1, 2027',
    plain: 'Roughly $39 million or more is headed to funds that back startups coming out of Iowa, Iowa State, and UNI research. Most local businesses will not be eligible.',
    body: `<p>Iowa, Iowa State, and UNI each have to put at least 1% of their foundation endowments into state-certified innovation funds that back companies built on university research. That works out to roughly $39 million or more. The law takes effect December 31, 2026, and the money has to be in place by July 1, 2027. A foundation can get a one-year waiver if there are not enough good funds or the market is bad.</p>`,
    matters: {
      heading: 'What this means for you',
      html: `<p>For most members, nothing. This money is for companies spun out of university research. If you are building something on technology licensed from one of the three universities, talk to that school's research office about which funds qualify.</p>`,
    },
    sources: [
      { label: 'The law as passed', publisher: 'Iowa Legislature', url: 'https://www.legis.iowa.gov/docs/publications/LGE/91/SF2453.pdf' },
      { label: 'State help for small businesses and startups', publisher: 'Opportunity Iowa', url: 'https://opportunityiowa.gov/business/small-business-entrepreneurs/small-business-resources' },
    ],
  },

  {
    id: 'cdl-english-sf2426',
    group: 'law',
    added: '2026-09-01',
    updated: '2026-12-28',
    topics: ['workforce'],
    title: 'New English test for commercial drivers starts January 19',
    meta: 'Senate File 2426. Testing starts January 19, 2027.',
    plain: 'Starting January 19, 2027, anyone getting or renewing a CDL has to pass an English test. That is earlier than the March 1 date in the law. Employers can already be fined $10,000 per driver who does not meet the federal English standard.',
    body: `<p>The Iowa DOT has set the start date. Beginning January 19, 2027, anyone applying for, renewing, transferring, or upgrading a CDL or learner's permit has to pass the test first. The law allowed until March 1.</p>
      <p>It is 30 multiple choice questions on a computer, with 20 minutes to finish and 80% to pass. A driver who fails can try again as soon as the next day. Once you pass, you never have to take it again.</p>
      <p>Drivers already have to meet the federal English standard, and the penalties are in place now. A driver who does not meet it faces a serious misdemeanor and a $1,000 fine. A carrier faces a $10,000 fine per driver and can be ordered off the road in Iowa.</p>`,
    matters: {
      heading: 'What this means for you',
      html: `<p>If you hire drivers for trucking, delivery, construction, or farm work, the fine lands on you, not just the driver. Find out which of your drivers have a CDL renewal coming up, because anyone renewing on or after January 19 needs to pass first. Build the test into your hiring timeline too.</p>`,
    },
    sources: [
      { label: 'Test start date, format, and passing score', publisher: 'Iowa DOT', url: 'https://iowadot.gov/drivers-licenses-ids/commercial-drivers/get-cdl/cdl-testing' },
      { label: 'The law as passed', publisher: 'Iowa Legislature', url: 'https://www.legis.iowa.gov/docs/publications/LGE/91/SF2426.pdf' },
      { label: 'Notable bills from this session', publisher: 'Iowa Capital Dispatch', url: 'https://iowacapitaldispatch.com/2026/05/04/the-2026-legislative-session-is-over-heres-what-passed-failed-and-what-is-already-iowa-law/' },
    ],
  },

  {
    id: 'grants-start-here',
    group: 'grants',
    added: '2026-09-01',
    updated: '2026-10-12',
    referrals: 'banking',
    topics: ['money'],
    title: 'Start here before you chase any grant',
    meta: 'Free help, no cost to you',
    plain: 'Iowa pays for free business counseling. Use it before you spend a weekend on an application you were never eligible for.',
    body: `
      <p>Grant applications take real time. The fastest way to waste a weekend is to write one you never qualified for. These services are free and they will tell you straight.</p>
      <ul>
        <li><strong>America's SBDC Iowa.</strong> Free one on one counseling. They help with business plans, financials, and figuring out which funding actually fits you.</li>
        <li><strong>The Iowa Center.</strong> Coaching plus small business lending for people who have trouble getting a conventional bank loan.</li>
        <li><strong>IASourceLink.</strong> A directory of Iowa business resources, searchable by what you need.</li>
        <li><strong>SCORE.</strong> Free mentoring from retired and working executives.</li>
      </ul>`,
    matters: {
      heading: 'Why this is the first entry, not the last',
      html: `
        <p>Most grants below have a catch. Some are only for nonprofits. Some require you to spend your own money first and get paid back. Some need a match. A counselor spots that in ten minutes.</p>
        <p>All of these are already listed on the chamber's Business Resources page. This entry just tells you which one to call first.</p>`,
    },
    sources: [
      { label: 'Find your local SBDC counselor', publisher: "America's SBDC Iowa", url: 'https://iowasbdc.org/' },
      { label: 'Coaching and small business loans', publisher: 'The Iowa Center', url: 'https://theiowacenter.org/' },
      { label: 'Search Iowa business resources', publisher: 'IASourceLink', url: 'https://www.iasourcelink.com/' },
      { label: 'The chamber resource list', publisher: 'Polk City Area Chamber', url: '/resources/' },
    ],
  },

  {
    id: 'grants-training-staff',
    group: 'grants',
    added: '2026-09-01',
    updated: '2026-12-28',
    referrals: 'hr',
    topics: ['money', 'workforce'],
    title: 'Money to train the people you already have',
    meta: 'Iowa Workforce Development and IEDA. Ongoing.',
    plain: 'Smaller manufacturers can get up to 80% of training costs back, and the program is taking applications now. Other programs cover apprenticeships and training your existing staff. This is the most overlooked money on this page.',
    body: `
      <p><strong>AMP'D Iowa.</strong> Advanced Manufacturing Pathways Development is a new program paid for with federal money. <strong>It is open now.</strong> The state takes applications on a rolling basis for as long as the money lasts. The first awards came out in October: about $1.39 million to 16 businesses.</p>
      <p>Manufacturers with fewer than 250 full-time employees get <strong>80% of training costs</strong> back. Those with 250 to 499 get 65%, and 500 or more get 50%. The cap is $4,000 per employee and $250,000 per employer. The state pays in two parts: when training ends, and after the worker stays six months. It covers new hires and people already on your payroll. You need a manufacturing industry code (NAICS 31 to 33) and an Iowa location, the job has to be on the federal list of eligible occupations, and you cannot have had permanent layoffs in the last six months. Applications are on IowaGrants.gov.</p>
      <p>Several longer-running programs help with the same problem.</p>
      <ul>
        <li><strong>Iowa Jobs Training Program, known as 260F.</strong> Helps pay to train employees you already have. Now run by Iowa Workforce Development. It is for businesses that manufacture, process, assemble, or do research and development. Retail, health care, and professional services businesses cannot use it.</li>
        <li><strong>Registered Apprenticeship.</strong> Yearly grants for businesses that already sponsor a registered apprenticeship program, covering more than 1,000 occupations. Not just the building trades. The 2026 window ran January 2 to February 2. We did not find 2027 dates posted when we checked December 28, so watch the page closely in January.</li>
        <li><strong>LaunchRA.</strong> State incentives for employers starting a brand new Registered Apprenticeship program. The state lists more than $1 million available.</li>
        <li><strong>Internship programs.</strong> The state's two internship grants, for innovative businesses and for STEM roles, are both closed for the year that runs July 2026 to June 2027 because the Legislature changed their funding. Check back next year.</li>
        <li><strong>Community College Consortium, part of the 260F program.</strong> For training projects where two or more businesses go in together. The same retail, health care, and professional services exclusion applies.</li>
        <li><strong>Child care grants for employers.</strong> Iowa Workforce Development has run Child Care Business Incentive Grants in past years to help employers expand child care for their workers. They are not open now, but watch for a new round given how tight local capacity is.</li>
      </ul>`,
    matters: {
      heading: 'Why this fits Polk City',
      html: `
        <p>Most Polk City businesses are too small to run a training budget. These programs are built for exactly that situation, and most apply to people already on your payroll, not just new hires. Be aware that most of them are aimed at manufacturing and similar work.</p>
        <p>If you are a smaller manufacturer, call about AMP'D first. An 80% reimbursement is a better deal than almost anything else on this page, and the money can run out, so do not sit on it.</p>
        <p>The consortium option is worth a look for the chamber itself. If several members need similar training, going in together may unlock money none of you could get alone. Tell the chamber if that interests you.</p>`,
    },
    sources: [
      { label: "AMP'D Iowa rules and eligibility", publisher: 'Iowa Workforce Development', url: 'https://workforce.iowa.gov/opportunities/grants/ampd' },
      { label: 'Apprenticeship funding, including LaunchRA', publisher: 'Iowa Workforce Development', url: 'https://workforce.iowa.gov/apprenticeship/funding' },
      { label: 'All Iowa Workforce Development grants', publisher: 'Iowa Workforce Development', url: 'https://workforce.iowa.gov/opportunities/grants' },
      { label: 'Training and workforce funding programs', publisher: 'Opportunity Iowa', url: 'https://opportunityiowa.gov/business/financial-assistance' },
    ],
  },

  {
    id: 'grants-targeted-small-business',
    group: 'grants',
    added: '2026-09-01',
    updated: '2026-10-12',
    topics: ['money'],
    title: 'If you are a woman, minority, veteran with a service-connected disability, or a person with a disability',
    meta: 'Targeted Small Business certification, IEDA',
    plain: 'Free state certification that gets you early access to state contracts and the right to sell up to $25,000 to state agencies without competitive bidding.',
    body: `
      <p>Iowa's Targeted Small Business program certifies businesses that are at least 51% owned, operated, and actively managed by a woman, a person with minority status, a service-disabled veteran, or a person with a disability. If the business has a board, at least 51% of the board must also be from these groups.</p>
      <p><strong>To qualify you must:</strong></p>
      <ul>
        <li>Be located in Iowa</li>
        <li>Operate for profit</li>
        <li>Average less than $4 million in gross income over the last three years</li>
      </ul>
      <p><strong>What certification gets you:</strong></p>
      <ul>
        <li>Early notice of state bid opportunities, 48 hours before they go public</li>
        <li>Bond waivers of up to $50,000 on state construction projects</li>
        <li>The ability to sell up to $25,000 in goods or services to a state agency without competitive bidding</li>
        <li>A listing in the public directory that both government and private buyers use</li>
        <li>Introductions to free business help and state purchasing contacts</li>
      </ul>`,
    matters: {
      heading: 'Why this is worth an afternoon',
      html: `
        <p>The certification itself costs nothing. The $4 million ceiling means nearly every chamber member who fits the ownership criteria qualifies on size.</p>
        <p>The part people miss is the procurement side. State agencies have to report how much they buy from certified businesses. That is a real sales channel, not a token gesture, and most eligible owners never sign up for it.</p>
        <p><strong>Who this is not for.</strong> If you do not sell to the state, certification is paperwork with no payoff. A restaurant, a boutique or a lawn care business will get nothing out of it. A contractor, printer, IT firm or marketing agency will.</p>
        <p><strong>There is also a loan.</strong> IEDA offers Targeted Small Business loans of up to $50,000 to start or expand. They can pay for equipment, furnishings, inventory, and some operating costs, but not real estate. You do not have to be certified to apply, and loan recipients get free business counseling. Start with the pre-application form and email it to tsbloan@iowaeda.com.</p>`,
    },
    sources: [
      { label: 'Program details and how to qualify', publisher: 'Opportunity Iowa', url: 'https://opportunityiowa.gov/business/small-business-entrepreneurs/small-business-resources/targeted-small-business-program' },
      { label: 'TSB loans and the pre-application form', publisher: 'Opportunity Iowa', url: 'https://opportunityiowa.gov/business/small-business-entrepreneurs/small-business-resources/targeted-small-business-program/tsb-loans' },
      { label: 'Start a certification application', publisher: 'Iowa Economic Development Authority', url: 'https://iowaeda.microsoftcrmportals.com/tsb-application-start/' },
      { label: 'What certification gets you as a state vendor', publisher: 'Iowa Dept. of Administrative Services', url: 'https://das.iowa.gov/vendors/targeted-small-business-program' },
    ],
  },

  {
    id: 'grants-food-and-farm',
    group: 'grants',
    added: '2026-09-01',
    updated: '2026-12-28',
    topics: ['money', 'development'],
    title: 'Food, farm, and anything you make from Iowa products',
    meta: 'Choose Iowa Value-Added Grants. Open now. Closes at noon on January 15, 2027.',
    plain: 'Up to $25,000 for equipment, a commercial kitchen, or an on-farm store. You have to match it dollar for dollar, and small and medium businesses get preference.',
    body: `
      <p>The Iowa Department of Agriculture runs cost-share grants to help businesses sell more Iowa agricultural products, either by producing more or by reaching new markets.</p>
      <p><strong>What it covers:</strong> equipment used to produce value-added agricultural products, an on-farm store or commercial kitchen, and food hub development or expansion.</p>
      <p><strong>The rules:</strong> up to $25,000. You must match the grant one to one from private sources, in cash, financing or other grant funds. In-kind contributions do not count. You cannot start the project or buy anything until the grant agreement is signed, and it has to finish within 12 months. Preference goes to small and medium businesses, meaning up to 250 full-time employees. Applications are scored and you need at least 70 points to be considered.</p>
      <p><strong>The timing.</strong> Applications are open now and close at noon on Friday, January 15, 2027. Winners are expected in late March. You need your match lined up and enough detail to score 70 points, so start this week.</p>
      <p><strong>An important exception.</strong> Meat and dairy processing projects are <em>not</em> eligible for this grant. They have their own separate programs, the Butchery Innovation Grant and the Dairy Innovation Grant, on the same website.</p>`,
    matters: {
      heading: 'Who this actually fits here',
      html: `
        <p>Think bakeries, coffee roasters, breweries, caterers, farm stands, anyone doing a commercial kitchen buildout, and any operation turning Iowa grown product into something you sell. If you are a butcher or a dairy operation, go straight to the separate grant for your industry instead.</p>
        <p>Watch the match requirement. If the grant covers $25,000, you need $25,000 of your own money in the project. Plan the cash flow before you apply, not after.</p>`,
    },
    sources: [
      { label: 'Guidelines, scoring and eligible projects', publisher: 'Choose Iowa', url: 'https://www.chooseiowa.com/grants/valueadded' },
      { label: 'All Choose Iowa grants, including butchery and dairy', publisher: 'Choose Iowa', url: 'https://www.chooseiowa.com/grants' },
    ],
  },

  {
    id: 'grants-manufacturers-and-startups',
    group: 'grants',
    added: '2026-09-01',
    updated: '2026-12-28',
    topics: ['money', 'development'],
    title: 'Manufacturers, inventors, and anyone selling overseas',
    meta: 'CIRAS, IEDA Innovation Continuum, and STEP',
    plain: 'Technology grants up to $75,000 for manufacturers, up to $75,000 for federal research applications, and help with the cost of finding customers in other countries. The manufacturing grant opens January 4, but only if you already asked for an assessment.',
    body: `
      <p><strong>Manufacturing 4.0 Technology Investment Program.</strong> Grants of up to $75,000 over the life of the business, for smart manufacturing equipment and connected-technology hardware or software.</p>
      <p>The conditions are specific. You need a <strong>1 to 1 cash match</strong>, from a private source. In-kind does not count. You need a manufacturing industry code (NAICS 31 to 33), 3 to 124 full-time employees across all locations, at least 51% of revenue from selling manufactured goods, at least three years in operation, and good standing with the Iowa Department of Revenue. Failure on that last one is an automatic denial.</p>
      <p><strong>The timing trap on this one is brutal.</strong> A CIRAS assessment from Iowa State is required and must be submitted with the application. But the window to <em>request</em> the assessment closes months before applications open. <strong>For this round, that window closed November 20, 2026.</strong> If you got your request in, applications open January 4, 2027 and close January 29, 2027 on IowaGrants.gov. If you did not, this round is out of reach. Last fall's request window opened September 8, so put early September on your calendar and check for the next one.</p>
      <p><strong>America's Seed Fund support.</strong> If you are going after a federal SBIR or STTR research grant, Iowa will put in up to $75,000. That is $50,000 once you win a phase one award and another $25,000 when you submit a phase two proposal.</p>
      <p><strong>The Iowa Innovation Continuum.</strong> Five state-backed funds that invest in Iowa companies through loans or royalty agreements rather than plain grants. These are for technology and high growth businesses, not Main Street retail.</p>
      <p><strong>Export help.</strong> IEDA's export programs, partly paid for by the federal STEP grant, pay back 75% of some costs, up to $8,000. That covers trade shows abroad, U.S. trade shows with a lot of foreign buyers, and translating your website or marketing for another country. They are only for selling outside the United States, not to other states. Apply at least 45 days before the event.</p>`,
    matters: {
      heading: 'Be honest about whether this is you',
      html: `
        <p>Most of these are not for a retail shop or a service business. They are for manufacturers, product companies, and technology startups.</p>
        <p>The manufacturing grants are the most likely fit for a Polk City area member. If you make something in a building with equipment in it, the CIRAS assessment is worth the call even if you never apply.</p>`,
    },
    sources: [
      { label: 'Manufacturing 4.0 rules, match and deadlines', publisher: 'Opportunity Iowa', url: 'https://opportunityiowa.gov/business/financial-assistance/manufacturing-40-technology-investment' },
      { label: 'Grants and funding programs', publisher: 'Opportunity Iowa', url: 'https://opportunityiowa.gov/business/financial-assistance/grants-funding' },
      { label: 'Export assistance programs', publisher: 'Opportunity Iowa', url: 'https://opportunityiowa.gov/business/international-trade/financial-services' },
      { label: 'Where these applications are filed', publisher: 'IowaGrants.gov', url: 'https://www.iowagrants.gov/' },
    ],
  },

  {
    id: 'grants-nonprofit-and-community',
    group: 'grants',
    added: '2026-09-01',
    updated: '2026-12-28',
    topics: ['money', 'development'],
    title: 'Community project money, and the catch on it',
    meta: 'Polk County is open now through February 28. Prairie Meadows runs January 4 to February 26.',
    plain: 'There is a lot of casino-funded grant money in Polk County, from $100 up to $1 million. Read this before you get excited: it is for nonprofits, not for-profit businesses.',
    body: `
      <p>Since 1989, Polk County and Prairie Meadows have put more than $1.8 billion back into the community through grant programs. There are two related tracks.</p>
      <p><strong>Prairie Meadows grants.</strong> Community Betterment Grants run from $100 to $99,999 for small and medium projects. Legacy Grants run from $100,000 to $1 million for large signature projects. Applications for 2027 open January 4 and close February 26. Categories include arts and culture, economic development, education, and health and human services.</p>
      <p><strong>Polk County grants.</strong> Funded from the county's share of Prairie Meadows profits and awarded by the Board of Supervisors. Community Betterment Grants run $500 to $10,000, and you apply December 1 to February 28, so that window is open now. Community Development Grants for larger projects run $15,000 to $100,000, and you apply July 1 to August 31.</p>
      <p><strong>The eligibility catch.</strong> Applicants must be nonprofits with IRS tax-exempt status, or a city, county, public school district, or church. A for-profit business cannot apply directly. Legacy Grant projects must be mainly in Polk or a nearby county. Organizations under religious management are not eligible for the county program under state law.</p>`,
    matters: {
      heading: 'How a business actually uses this',
      html: `
        <p>You cannot apply for your storefront. But the chamber is a nonprofit, and so are most of the community organizations you work with. Projects that improve the business district, fund a community event, or build shared infrastructure can go through one of those.</p>
        <p>One warning worth having. Demand for county betterment grants has tripled in recent years, and the county saw its highest volume of declined requests in at least fifteen years. Assume it is competitive and apply early.</p>
        <p>If you have a project idea that would help Polk City businesses generally, bring it to the chamber in early January. Both windows close at the end of February, and putting an application together takes longer than people think.</p>`,
    },
    sources: [
      { label: 'Prairie Meadows grant programs and deadlines', publisher: 'Prairie Meadows', url: 'https://www.prairiemeadows.com/about-us/grant-programs' },
      { label: 'Polk County community grants', publisher: 'Polk County', url: 'https://communitygrants.polkcountyiowa.gov/ProgramInformation' },
      { label: 'Reporting on rising demand for county grants', publisher: 'Axios Des Moines', url: 'https://www.axios.com/local/des-moines/2025/06/24/polk-county-grant-rules-demand-triples' },
    ],
  },

  {
    id: 'grants-where-to-look',
    group: 'grants',
    added: '2026-09-01',
    updated: '2026-10-12',
    topics: ['money'],
    title: 'Where to look for everything else',
    meta: 'Two official listings, plus one common trap',
    plain: 'IowaGrants.gov lists every state grant. Grants.gov lists every federal one. And USDA rural programs usually will not work here, for a reason worth understanding.',
    body: `
      <p><strong>IowaGrants.gov</strong> is the state's official listing of open grant opportunities. Anyone can browse it. Search by agency or keyword.</p>
      <p><strong>Grants.gov</strong> is the federal equivalent.</p>
      <p><strong>The USDA rural trap.</strong> People see that Polk City has about 6,500 residents and assume USDA rural business programs apply. Two problems. First, some of those programs, like Rural Business Development Grants, only take applications from a city, county, tribe, or nonprofit, not from the business itself. Second, and more important, eligibility is not just about your town's population. Money has to go to areas outside the built-up edge of any city of 50,000 or more. Polk City sits right against Ankeny, which passed 77,000 people. Check the USDA eligibility map for your specific address before you invest any time.</p>`,
    matters: {
      heading: 'A word on grant scams',
      html: `
        <p>If a company emails or calls offering to get you a business grant for a fee, it is a scam. Real government grants never require an upfront payment to apply, and no one can guarantee you an award.</p>
        <p>Every legitimate program on this page is listed on a .gov site and free to apply for. If you are not sure, call the SBDC before you send anyone money.</p>`,
    },
    sources: [
      { label: 'State of Iowa grant listings', publisher: 'IowaGrants.gov', url: 'https://www.iowagrants.gov/' },
      { label: 'Federal grant listings', publisher: 'Grants.gov', url: 'https://www.grants.gov/' },
      { label: 'Rural Business Development Grant rules', publisher: 'USDA Rural Development', url: 'https://www.rd.usda.gov/programs-services/business-programs/rural-business-development-grants' },
    ],
  },

  {
    id: 'voting-dates-2026',
    group: 'ballot',
    archived: true,
    added: '2026-10-12',
    topics: ['elections'],
    title: 'Voting dates and deadlines for November 3',
    meta: 'Early voting starts October 14',
    plain: 'Early voting opens October 14. Mail ballot requests are due October 19. Polk City has its own early voting day on October 20.',
    body: `
      <ul>
        <li><strong>Wednesday, October 14.</strong> Early voting starts at the Polk County Election Office, 2309 Euclid Ave., Des Moines. Open 8 a.m. to 4:30 p.m. weekdays through November 2, plus Saturday, October 24 (8 a.m. to 4 p.m.) and Saturday, October 31 (8 a.m. to 5 p.m.). Mailed ballots go out the same day.</li>
        <li><strong>Monday, October 19 at 5 p.m.</strong> Mail ballot requests must be received by the county. Postmarks do not count. This is also the deadline to pre-register. After that you can still register in person when you vote, with ID and proof of address.</li>
        <li><strong>Tuesday, October 20, 10 a.m. to 4 p.m.</strong> Early voting in Polk City at the Community Room, 200 S. 4th St. Nearby: Heartland Church in Ankeny (October 19), Bondurant Library (October 20), and Johnston Library (October 21 to 24).</li>
        <li><strong>Tuesday, November 3.</strong> Polls are open 7 a.m. to 8 p.m. Polk City 1 votes at Lakeside Fellowship, 1121 W. Bridge Rd. Polk City 2 votes at Polk City United Methodist Church, 1421 W. Broadway St. Mailed ballots must arrive by 8 p.m. that day, so mail them at least a week early.</li>
      </ul>
      <p>Statewide offices are also on the ballot: Attorney General, Secretary of State, Auditor, Treasurer, and Secretary of Agriculture.</p>`,
    matters: {
      heading: 'Why this is on a chamber website',
      html: `<p>Your employees vote too. Posting these dates in the break room costs nothing. If you have staff who work long shifts, the October 20 satellite in town is the easiest way for them to vote without losing time.</p>`,
    },
    sources: [
      { label: 'November 3 voter information and sample ballots', publisher: 'Polk County Auditor', url: 'https://www.polkcountyiowa.gov/county-auditor/election/news-and-press-releases/general-election-november-3-2026-voter-information/' },
      { label: 'Track your mailed ballot', publisher: 'Iowa Secretary of State', url: 'https://sos.iowa.gov/elections/absenteeballotstatus/absentee/search' },
      { label: 'Make a plan to vote', publisher: 'Iowa Secretary of State', url: 'https://sos.iowa.gov/news-resources/secretary-pate-encourages-iowans-make-plan-vote-2026-general-election' },
    ],
  },

  {
    id: 'state-legislature-races',
    group: 'ballot',
    added: '2026-09-01',
    updated: '2026-12-28',
    topics: ['elections', 'tax'],
    title: 'Your new state legislators: Sen. Wes Enos and Rep. Austin Stubbs',
    meta: 'Senate District 23 and House District 45. Session starts January 11.',
    plain: 'Both are Republicans who won open seats, and neither has served in the Legislature before. Both landed on committees that matter to local business.',
    body: `
      <p>Polk City sits in <strong>Iowa Senate District 23</strong> and <strong>Iowa House District 45</strong>. Neither race had an incumbent, so both winners are new.</p>

      <h4>Senate District 23: Wes Enos (Republican)</h4>
      <p>Enos is a former Bondurant City Council member. He defeated Tony Thompson (Democrat), a farmer and business owner from Elkhart. In the Polk County count, Enos had 52.30% and Thompson had 47.57%. The district also reaches into Dallas County, so the full total is a little different. Enos replaces Jack Whitver, who did not run again.</p>
      <p><strong>His committees:</strong> vice chair of Local Government, and vice chair of the budget panel for economic development. He also sits on Commerce, Ways and Means, State Government, Workforce, and Health and Human Services. Ways and Means is where tax bills go.</p>

      <h4>House District 45: Austin Stubbs (Republican)</h4>
      <p>Stubbs defeated Kendra Haug (Democrat), 57.63% to 42.20% in the Polk County count. He won the June primary over four-term Rep. Brian Lohse.</p>
      <p><strong>His committees:</strong> vice chair of Health and Human Services. He also sits on Commerce, Veterans Affairs, and the budget panel for the justice system.</p>`,
    matters: {
      heading: 'Why this is the most important thing on this page for the chamber',
      html: `
        <p>Nobody representing Polk City at the Statehouse has held the job before. That is an opening. A new legislator's first year is when they are most open to hearing from constituents.</p>
        <p>The committee seats help. Local Government and Ways and Means are the kind of committees where changes to the property tax cap and TIF get worked out. Those are the two issues that decide how easily Polk City can land commercial projects.</p>
        <p>They have already started showing up. Enos introduced himself to the Polk City Council on November 23, and Stubbs was on the council's December 14 agenda.</p>
        <p>Neither one arrives already knowing our commercial development problem or our 90 to 10 tax base. Someone has to tell them, and the best time is before January 11.</p>`,
    },
    sources: [
      { label: 'Polk County results for Senate District 23 and House District 45', publisher: 'Polk County Election Office', url: 'https://www.polkelectionia.gov/ElectionNight' },
      { label: 'Full 2027 committee lists for both chambers', publisher: 'BrownWinick', url: 'https://www.brownwinick.com/insights/governor-elect-rob-sand-announces-additional-administration-appointments-legislative-committee-assignments-announced' },
      { label: 'House committee leadership', publisher: 'Iowa House Republicans', url: 'https://www.iowahouserepublicans.com/speaker_grassley_announces_committee_leadership_92ga' },
      { label: 'Senate committee assignments', publisher: 'KIOW', url: 'https://kiow.com/2026/12/07/iowa-senate-committee-assignments-announced/' },
      { label: 'Find your legislators by address', publisher: 'Iowa Legislature', url: 'https://www.legis.iowa.gov/legislators/find' },
    ],
  },

  {
    id: 'governor-race',
    group: 'ballot',
    added: '2026-09-01',
    updated: '2026-12-28',
    topics: ['elections', 'tax'],
    title: 'Governor: Rob Sand won, and takes office in January',
    meta: 'Rob Sand (D) defeated Zach Lahn (R). Public swearing-in January 15.',
    plain: 'Rob Sand, the state auditor, won the open seat. Republicans kept both chambers of the Legislature, so the two parties will have to agree for a bill to become law.',
    body: `
      <p>Rob Sand (Democrat) won with 55.5% to Zach Lahn's 44.4%, according to the Associated Press. The vote is certified. Gov. Kim Reynolds did not run again.</p>
      <p>Sand's public swearing-in is Friday, January 15, 2027. Dave Muhlbauer will be lieutenant governor.</p>
      <p>Republicans kept the Legislature. The House will be 56 Republicans and 44 Democrats. The Senate will be 32 Republicans and 18 Democrats. Iowa has had a Republican governor and a Republican Legislature since 2017. That ends in January.</p>
      <p>One thing is not changing. Debi Durham stays on as director of the Iowa Economic Development Authority, the agency behind many of the programs in our Grants section.</p>`,
    matters: {
      heading: 'Why it matters for business',
      html: `
        <p><strong>Divided government changes how bills move.</strong> In most cases a bill now needs both the Republican Legislature and the Democratic governor to agree.</p>
        <p><strong>The veto matters again.</strong> Overriding a veto takes two thirds of each chamber. In the House that is 67 votes, and Republicans will have 56.</p>
        <p><strong>Expect slower, more negotiated change.</strong> That can cut both ways for a business. Fewer surprises, but also fewer quick fixes.</p>`,
    },
    sources: [
      { label: 'Inauguration schedule', publisher: 'Sand-Muhlbauer Inaugural Committee', url: 'https://www.iowaforall.com/news/sand-muhlbauer-inaugural-committee-announces-inauguration-schedule/' },
      { label: 'Governor race overview and results', publisher: 'Ballotpedia', url: 'https://ballotpedia.org/Iowa_gubernatorial_and_lieutenant_gubernatorial_election,_2026' },
      { label: 'The new Legislature, seat by seat', publisher: 'MultiState', url: 'https://www.multistate.us/elections/state/iowa' },
      { label: 'Administration appointments so far', publisher: 'BrownWinick', url: 'https://www.brownwinick.com/insights/governor-elect-rob-sand-announces-additional-administration-appointments-legislative-committee-assignments-announced' },
    ],
  },

  {
    id: 'income-tax-amendment-sjr11',
    group: 'ballot',
    added: '2026-09-01',
    updated: '2026-12-28',
    topics: ['tax', 'elections'],
    title: 'Tax amendment passed: income tax increases now need two thirds',
    meta: 'Constitutional Amendment 1. It started as Senate Joint Resolution 11.',
    plain: 'Iowa voters approved it. Raising the individual or corporate income tax rate, or creating a new state income tax, now takes two thirds of each chamber instead of a simple majority. Local option taxes are not covered.',
    body: `
      <p>Amendment 1 passed statewide with 56.2% voting yes.</p>
      <p>Polk County went the other way. In the county's own count, 51.34% voted no and 48.66% voted yes. The statewide total is what decides it.</p>
      <p>Some background worth having. Iowa's individual income tax is a flat 3.8%. The current state budget is $9.6 billion. It plans to spend about $1.2 billion more than it takes in, covered by drawing down a savings fund.</p>`,
    matters: {
      heading: 'What this means for you',
      html: `
        <p>For planning purposes, a state income tax increase just got much harder to pass. Neither party holds two thirds of either chamber in 2027.</p>
        <p>The question underneath this is where the money comes from if the budget gets tight. When income taxes are hard to raise, the pressure can shift to sales taxes, fees, and property taxes. Property taxes were just capped at the local level. Watch those three once the session starts.</p>`,
    },
    sources: [
      { label: 'Statewide result for Amendment 1', publisher: 'MultiState', url: 'https://www.multistate.us/elections/ballot-measures/iowa/2026-amendment-1-21150' },
      { label: 'Polk County results, including the amendment', publisher: 'Polk County Election Office', url: 'https://www.polkelectionia.gov/ElectionNight' },
      { label: 'The amendment, the vote, and the budget picture', publisher: 'NFIB Iowa', url: 'https://www.nfib.com/news/news/the-iowa-legislative-session-recap/' },
    ],
  },

  {
    id: 'congressional-district',
    group: 'ballot',
    added: '2026-09-01',
    updated: '2026-12-28',
    topics: ['elections'],
    title: 'U.S. House, 3rd District: Sarah Trone Garriott won',
    meta: 'Sarah Trone Garriott (D) defeated Rep. Zach Nunn (R). Changes hands January 3.',
    plain: 'Polk City gets a new member of Congress on January 3. If you have an open case with Rep. Nunn\'s office, ask now how it gets handed off.',
    body: `
      <p>All of Polk County, including Polk City, is in Iowa's <strong>3rd</strong> Congressional District.</p>
      <p><strong>Sarah Trone Garriott (Democrat)</strong> won with 53.5% to Zach Nunn's 46.2%, according to the Associated Press. The vote is certified.</p>
      <p>Trone Garriott is a state senator from West Des Moines. Nunn, from Bondurant, has held the seat since 2023. The new Congress starts January 3, 2027.</p>`,
    matters: {
      heading: 'Why this office matters even if you never vote',
      html: `
        <p>Your congressional office is who you call when a federal agency is sitting on something. A stuck permit, an SBA loan problem, an export question, a dispute with a federal contractor. That is casework, and every congressional office does it regardless of party.</p>
        <p><strong>If you have something open right now,</strong> call Rep. Nunn's office before January 3 and ask what happens to your case. After that, contact Rep. Trone Garriott's office.</p>`,
    },
    sources: [
      { label: '3rd District race overview and results', publisher: 'Ballotpedia', url: 'https://ballotpedia.org/Iowa%27s_3rd_Congressional_District_election,_2026' },
      { label: 'Constituent services until January 3', publisher: 'Office of Rep. Zach Nunn', url: 'https://nunn.house.gov/' },
      { label: 'District maps for Polk County', publisher: 'Polk County Auditor', url: 'https://www.polkcountyiowa.gov/county-auditor/election/election-maps/' },
    ],
  },

  {
    id: 'senate-race',
    group: 'ballot',
    added: '2026-09-01',
    updated: '2026-12-28',
    topics: ['elections'],
    title: 'U.S. Senate: Josh Turek won',
    meta: 'Josh Turek (D) defeated Ashley Hinson (R) and Thomas Laehn (L)',
    plain: 'Josh Turek, a state representative, won the seat Joni Ernst is leaving. He takes office in January.',
    body: `
      <p>Josh Turek (Democrat) won with 50.5%. Ashley Hinson (Republican) had 46.3% and Thomas Laehn (Libertarian) had 3.1%, according to the Associated Press. The vote is certified.</p>
      <p>He joins Sen. Chuck Grassley (Republican), so Iowa will have one senator from each party.</p>`,
    matters: {
      heading: 'Why it matters for business',
      html: `
        <p>Tariffs and farm income stay the issue to watch. When farm income drops, it hits equipment dealers, seed and fertilizer suppliers, trucking, and eventually the restaurants and shops those families spend money at.</p>
        <p>A new senator is building a state staff in January. That is a good time for the chamber to introduce itself.</p>`,
    },
    sources: [
      { label: 'Senate race overview and results', publisher: 'Ballotpedia', url: 'https://ballotpedia.org/United_States_Senate_election_in_Iowa,_2026' },
    ],
  },

  {
    id: 'county-township-local-races',
    group: 'ballot',
    added: '2026-09-01',
    updated: '2026-12-28',
    topics: ['elections'],
    title: 'Polk County: three new supervisors, and the county attorney reelected',
    meta: 'New terms start in January',
    plain: 'Three of the five county supervisors will be new. None of the three seats cover Polk City, but the whole board decides county taxes and grants that reach us.',
    body: `
      <h4>Board of Supervisors</h4>
      <ul>
        <li><strong>District 1:</strong> John Forbes (Democrat) won with no opponent on the November ballot. He beat Supervisor Matt McCoy in the June primary.</li>
        <li><strong>District 4:</strong> Heather Jones-Brown (Democrat) defeated Alyson DeMoss (Republican), 62.27% to 37.53%. She replaces Tom Hockensmith, who is retiring.</li>
        <li><strong>District 5:</strong> Izaah Knox (Democrat) won with no opponent on the November ballot. He replaces Angela Connolly, who is retiring.</li>
      </ul>
      <h4>Countywide offices</h4>
      <ul>
        <li><strong>County Attorney.</strong> Kimberly Graham (Democrat) was reelected, 62.37% to 37.46% over Jonah Dyer (Republican).</li>
        <li><strong>County Recorder.</strong> Lisa J. Chiodo (Democrat) won the open seat without an opponent.</li>
        <li><strong>County Treasurer.</strong> Mary L. Wells (Democrat) was reelected without an opponent.</li>
      </ul>
      <p>City council and school board are next. Iowa holds those in odd years, so they are on the ballot in November 2027.</p>`,
    matters: {
      heading: 'Why the county board matters to you',
      html: `
        <p>This is the body that sets the county property tax levy, decides how Polk County spends its Community Development Block Grant money, and awards the county community betterment grants covered in the Grants section.</p>
        <p>Early 2027 is a good time to make sure the new supervisors know Polk City exists.</p>`,
    },
    sources: [
      { label: 'Polk County election results', publisher: 'Polk County Election Office', url: 'https://www.polkelectionia.gov/ElectionNight' },
      { label: 'Democrats keep control of the Board of Supervisors', publisher: 'Axios Des Moines', url: 'https://www.axios.com/local/des-moines/2026/11/04/polk-county-supervisors-election-win-control-republicans' },
    ],
  },

  {
    id: 'rfp-300-s-4th',
    group: 'local',
    added: '2026-12-28',
    topics: ['development'],
    title: 'The city is looking for someone to develop the lot next to City Hall',
    meta: '300 S. 4th Street. Proposals due February 17, 2027, before 10 a.m.',
    plain: 'The city wants proposals to buy and develop just under an acre near the Town Square. Plans that include commercial space get preference.',
    body: `
      <p>The council voted November 23 to ask for proposals. The city owns the lot, which is 0.911 acres and currently zoned R-2, a residential zone. It was once considered as a site for a new police station.</p>
      <p>Proposals are due electronically to the city clerk before 10 a.m. on Wednesday, February 17, 2027. The full request and any changes to it are on the city website.</p>`,
    matters: {
      heading: 'What this means for you',
      html: `
        <p>If you have wanted space near the Town Square, or know a developer who should see this, now is the time to say so. A developer with a local business already interested in the space has a stronger pitch.</p>
        <p>Even if you are not building anything, this decides what sits next to City Hall for a long time.</p>`,
    },
    sources: [
      { label: 'Current requests for proposals', publisher: 'City of Polk City', url: 'https://www.polkcityia.gov/452/Current-Requests-for-Proposals' },
      { label: 'Council minutes, November 23', publisher: 'City of Polk City', url: 'https://www.polkcityia.gov/AgendaCenter/ViewFile/Minutes/_11232026-182' },
    ],
  },

  {
    id: 'economic-development-manager',
    group: 'local',
    added: '2026-09-01',
    updated: '2026-10-12',
    topics: ['development'],
    title: 'Polk City has someone working on business recruitment now',
    meta: 'Started July 2026',
    plain: 'Jake Smith works in Polk City two days a week on bringing in and growing businesses. This is a new resource. Use it.',
    body: `<p>The city and the Greater Des Moines Partnership set up a trial arrangement. The Partnership hired Jake Smith as an Economic Development Manager. He has been based in Polk City two days a week since mid July.</p>`,
    matters: {
      heading: 'What this means for you',
      html: `
        <p>There is now a real person, with metro level resources behind him, spending regular time in town on business growth. A year ago that did not exist.</p>
        <p>If you are looking to expand, move, find space, or get connected to someone, this is a door worth knocking on. Tell the chamber what you need and we will make sure it gets to the right people.</p>`,
    },
    sources: [
      { label: 'Council packet announcing the arrangement', publisher: 'City of Polk City', url: 'https://www.polkcityia.gov/AgendaCenter/ViewFile/Agenda/_07132026-155' },
      { label: 'Partnership benefits for chamber members', publisher: 'Greater Des Moines Partnership', url: 'https://www.dsmpartnership.com/investors-and-affiliate-network/regional-chamber-members/member-benefits' },
    ],
  },

  {
    id: 'cdbg-funding',
    group: 'local',
    added: '2026-09-01',
    updated: '2026-10-12',
    topics: ['development'],
    title: 'Federal grant money renewed for Polk County',
    meta: 'Announced August 11, 2026',
    plain: 'Polk County got $2.5 million in federal money for things like sidewalks and utilities. Polk City is one of nine cities that can tap it.',
    body: `
      <p>Polk County received $2.5 million in federal housing and development funding. Going forward it qualifies for up to $987,000 a year.</p>
      <p>Nine cities take part, including Polk City. The others are Altoona, Bondurant, Clive, Grimes, Johnston, Pleasant Hill, Urbandale, and Windsor Heights, plus the unincorporated parts of the county.</p>`,
    matters: {
      heading: 'What this means for you',
      html: `<p>Each city picks what it spends the money on, and the list changes year to year. Sidewalks, utilities, accessibility work, and other infrastructure all qualify. So does storefront facade rehabilitation, which is the use most directly aimed at businesses. If your block is due for that kind of work, getting into the conversation early is how you have a say in the timing. Otherwise you find out when the orange barrels show up.</p>`,
    },
    sources: [
      { label: 'The announcement and the list of cities', publisher: 'Polk County', url: 'https://www.polkcountyiowa.gov/news-and-announcements/polk-county-announces-continuation-of-federal-community-development-block-grants-cdbg/' },
    ],
  },

  {
    id: 'commercial-residential-imbalance',
    group: 'local',
    added: '2026-09-01',
    topics: ['development', 'tax', 'workforce'],
    title: 'Polk City has lots of houses and not enough businesses',
    meta: 'From the city comprehensive plan and council priorities',
    plain: 'Houses make up about 90% of the tax base. Residents, the council, and the business community all agree we need more commercial. That agreement is unusual, and it is worth using.',
    body: `
      <p>Polk City is one of the fastest growing cities of its size in Iowa, at roughly 6,500 people. Stores and businesses have not kept up with all the new houses.</p>
      <p>When the city asked residents for input on its long range plan, 74% said the lack of jobs was a weakness. Lack of commercial development came out as the number one weakness overall. City leaders have said bringing in more commercial development is the council's top priority.</p>`,
    matters: {
      heading: 'Why the chamber keeps bringing this up',
      html: `
        <p>Residents, the city council, and business owners all want the same thing here. That almost never happens. It is the strongest position we have when we talk to the city or to lawmakers.</p>
        <p>Housing is part of the same problem. More than half the homes for sale here have been priced at $500,000 and up. Most people who work at Polk City businesses cannot afford to live here, so they commute. That makes it a hiring problem, not just a housing problem. If it is affecting your ability to staff up, tell us. Real examples from real members are what make the case.</p>`,
    },
    sources: [
      { label: "Why commercial development is the council's top priority", publisher: 'Business Record', url: 'https://www.businessrecord.com/commercial-development-no-1-priority-for-polk-city/' },
      { label: 'New retail helping balance the tax base', publisher: 'Business Record', url: 'https://www.businessrecord.com/new-polk-city-retail-center-helping-balance-communitys-tax-base/' },
      { label: 'Coverage of the debate over growth near Saylorville', publisher: 'WHO 13', url: 'https://who13.com/news/metro-news/polk-city-divided-moving-forward-on-development-near-saylorville-campgrounds/' },
    ],
  },

  {
    id: 'project-watchlist',
    group: 'local',
    added: '2026-09-01',
    updated: '2026-12-28',
    topics: ['development'],
    title: 'Projects worth watching',
    meta: 'Checked and updated at each review',
    plain: 'The council approved the 510 S. 3rd Street deal. The trail is nearly done, with a ribbon cutting planned for spring. Two traffic and downtown studies come out in 2027.',
    body: `
      <ul>
        <li><strong>510 S. 3rd Street.</strong> On October 15 the council voted 4 to 1 to approve a development agreement with HBU DEV PC1, LLC. The plan is 32 apartments first and commercial space second. The developers said the commercial part could take 1 to 5 years. Rezoning and site plan approval still have to happen.</li>
        <li><strong>Polk City Junction Trail.</strong> The link between the Neal Smith Trail and the High Trestle Trail is nearly finished after 11 years. The city plans a ribbon cutting in spring 2027. A trailhead behind the Town Square is under construction.</li>
        <li><strong>West Bridge Road and Parker Boulevard.</strong> On November 23 the council approved a site plan for a commercial lot here. The city expects new businesses to open in this development. No opening dates yet.</li>
        <li><strong>Highway 415 traffic study.</strong> The city says it will share results in early 2027.</li>
        <li><strong>Corridor Study and Downtown Assessment.</strong> The city took public comment in November and will announce the outcome in 2027. This one covers the Town Square area.</li>
        <li><strong>N. 3rd Street and E. Northside Drive.</strong> Intersection work was still being billed in December, and the city says its new roundabout is fully open.</li>
        <li><strong>Regional Park.</strong> Six soccer fields and a ball practice field. The city hopes to open for play in spring 2028.</li>
      </ul>
      <p>The next regular council meeting is January 11, 2027.</p>`,
    matters: {
      heading: 'The one to plan around',
      html: `<p>The trail. Cyclists and walkers coming through means more people passing your door, and the first riding season with the link in place starts this spring. If you sell food, drinks, retail, rentals, or services, decide now what you want to have ready for the ribbon cutting.</p>`,
    },
    sources: [
      { label: 'December 2026 city newsletter', publisher: 'City of Polk City', url: 'https://www.polkcityia.gov/DocumentCenter/View/1854/DECEMBER-2026-Newsletter' },
      { label: 'Council minutes, October 15 vote on 510 S. 3rd Street', publisher: 'City of Polk City', url: 'https://www.polkcityia.gov/AgendaCenter/ViewFile/Minutes/_10152026-171' },
      { label: 'Council minutes, November 23', publisher: 'City of Polk City', url: 'https://www.polkcityia.gov/AgendaCenter/ViewFile/Minutes/_11232026-182' },
      { label: 'Council agendas and packets', publisher: 'City of Polk City', url: 'https://www.polkcityia.gov/AgendaCenter' },
    ],
  },
];

/* Sources we check. Shown near the bottom of the page. */
const WATCHLIST = [
  { label: 'City of Polk City', note: 'Council agendas and minutes. The most useful source on this list.', url: 'https://www.polkcityia.gov/' },
  { label: 'Polk County announcements', note: 'Grants, county programs, and supervisor decisions.', url: 'https://www.polkcountyiowa.gov/news-and-announcements/' },
  { label: 'Iowa Legislature', note: 'The official list of bills that became law, with effective dates.', url: 'https://www.legis.iowa.gov/law/statutory/acts/enrolledBills' },
  { label: 'Iowa Capital Dispatch', note: 'Nonprofit statehouse reporting. Good for the why behind a bill.', url: 'https://iowacapitaldispatch.com/' },
  { label: 'NFIB Iowa', note: 'Small business take on state laws. They advocate for a point of view, so read it as one side.', url: 'https://www.nfib.com/state-news/iowa' },
  { label: 'Business Record', note: 'Des Moines area business news. Covers Polk City regularly.', url: 'https://www.businessrecord.com/' },
  { label: 'Iowa Public Radio', note: 'Statewide news and policy coverage.', url: 'https://www.iowapublicradio.org/' },
  { label: 'Ballotpedia', note: 'Neutral reference on candidates, offices, and ballot questions.', url: 'https://ballotpedia.org/Iowa' },
  { label: 'Greater Des Moines Partnership', note: 'Now a direct partner through the economic development arrangement.', url: 'https://www.dsmpartnership.com/' },
];
