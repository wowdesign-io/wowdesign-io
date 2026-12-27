import type { FaqItem } from './schema'

export function getInsight(slug: string) {
  const article = INSIGHTS.find((item) => item.slug === slug)
  if (!article) throw new Error(`Unknown insight: ${slug}`)
  return article
}

export type InsightFigure = {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export type InsightSource = {
  label: string
  url: string
  note?: string
}

export type InsightWorkedExample = {
  title: string
  rows: string[]
  note: string
}

export type InsightArticle = {
  slug: string
  tag: string
  h1: string
  description: string
  answer: string
  datePublished: string
  dateModified: string
  faqs: FaqItem[]
  /** ≤3 bullets, ≤60 words total. Renders nothing when empty. */
  takeaways?: string[]
  pullQuote?: string
  figures?: InsightFigure[]
  workedExample?: InsightWorkedExample
  sources?: InsightSource[]
  /** Per-post CTA lead-in. Falls back to shared calc copy. */
  ctaLead?: string
  /** Per-post CTA headline. Falls back to “Stop Funding the Bank…”. */
  ctaTitle?: string
  /** Override related-questions module; else defaults in insights-related.ts */
  related?: string[]
  /** Absolute or site-path OG image. Falls back to default OG. */
  ogImage?: string
}

/** Hub / lists: newest first (datePublished, then dateModified). */
export function insightsByNewest(): InsightArticle[] {
  return [...INSIGHTS].sort((a, b) => {
    const byPublished = b.datePublished.localeCompare(a.datePublished)
    if (byPublished !== 0) return byPublished
    const byModified = b.dateModified.localeCompare(a.dateModified)
    if (byModified !== 0) return byModified
    return a.slug.localeCompare(b.slug)
  })
}

/**
 * Hub card order: construction-loan / presale cluster first, then sales process, then product.
 * Unlisted slugs append newest-first at the end.
 */
const HUB_ORDER: string[] = [
  'construction-loan-extra-month',
  'construction-loan-presale-requirement',
  'why-construction-lenders-care-about-presales',
  'how-fast-pre-sell-construction-loan-draw',
  'what-counts-qualifying-presale-construction-loan',
  'how-long-sell-out-20-40-unit-condo',
  'sell-pre-construction-condos-faster',
  'sell-last-units-pre-construction-condo',
  'keep-pre-construction-buyers-from-backing-out',
  'follow-up-pre-construction-buyers',
  'what-sales-team-should-know-before-calling',
  'interactive-floor-plan-vs-pdf',
  'virtual-showroom-pre-construction',
  'digital-twin-pre-construction',
  'boutique-website-besides-renderings',
]

export function insightsForHub(): InsightArticle[] {
  const bySlug = new Map(INSIGHTS.map((a) => [a.slug, a]))
  const ordered: InsightArticle[] = []
  for (const slug of HUB_ORDER) {
    const article = bySlug.get(slug)
    if (article) {
      ordered.push(article)
      bySlug.delete(slug)
    }
  }
  for (const article of insightsByNewest()) {
    if (bySlug.has(article.slug)) ordered.push(article)
  }
  return ordered
}

/** Body word counts from page.tsx (JSX stripped). Hub read time = body + answer + FAQs ÷ 200. */
const INSIGHT_BODY_WORDS: Record<string, number> = {
  'construction-loan-extra-month': 692,
  'construction-loan-presale-requirement': 747,
  'digital-twin-pre-construction': 1082,
  'follow-up-pre-construction-buyers': 515,
  'interactive-floor-plan-vs-pdf': 454,
  'sell-pre-construction-condos-faster': 1002,
  'virtual-showroom-pre-construction': 465,
  'boutique-website-besides-renderings': 1040,
  'how-long-sell-out-20-40-unit-condo': 790,
  'what-sales-team-should-know-before-calling': 749,
  'keep-pre-construction-buyers-from-backing-out': 856,
  'why-construction-lenders-care-about-presales': 1073,
  'how-fast-pre-sell-construction-loan-draw': 796,
  'sell-last-units-pre-construction-condo': 574,
  'what-counts-qualifying-presale-construction-loan': 530,
}

/** Minutes at ~200 wpm. Floor 3. */
export function insightsReadMinutes(article: InsightArticle): number {
  const meta = [article.answer, ...(article.takeaways ?? []), ...article.faqs.flatMap((f) => [f.q, f.a])]
  const metaWords = meta.reduce((n, text) => n + text.trim().split(/\s+/).filter(Boolean).length, 0)
  const bodyWords = INSIGHT_BODY_WORDS[article.slug] ?? 500
  return Math.max(3, Math.round((bodyWords + metaWords) / 200))
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'construction-loan-extra-month',
    tag: 'Construction loan',
    h1: 'How much does an extra month of a construction loan cost?',
    description:
      'Monthly construction-loan interest is loan × rate ÷ 12. On a typical boutique $10M–$15M loan at about 8%, that is about $67k–$100k a month to the bank. Add marketing and ops. Size the month from your loan.',
    answer:
      'Monthly construction-loan interest is loan × rate ÷ 12. On a typical boutique $10M–$15M loan at about 8%, that is about $67k–$100k a month to the bank. A $12M loan at 8% is $80,000. Add marketing and ops on top. Three extra months at that size is $240k of interest before burn. Size it from your loan.',
    datePublished: '2026-09-08',
    dateModified: '2026-12-21',
    ctaLead: 'Put your loan, rate, and monthly burn on the calculator.',
    ctaTitle: 'What does an extra month cost on your numbers?',
    takeaways: [
      'Monthly interest is loan × rate ÷ 12. A $12M loan at 8% is $80,000.',
      'Ads and ops keep running. Leave burn at 0 only if you want the bank line.',
      'Extra months can deplete the interest reserve before sell-out. That is still your month.',
    ],
    pullQuote: 'The extra month is loan × rate ÷ 12, plus whatever you still spend until the last unit is gone.',
    workedExample: {
      title: 'Illustrative: interest plus burn',
      rows: [
        '$12M loan × 8% ÷ 12 = $80,000 interest per month.',
        'Three extra months of interest = $240,000.',
        'Add $15k/mo burn × 3 = $45,000. Extra three months = $285,000.',
        'Method: (loan × rate ÷ 12 × months) + (monthly burn × months).',
      ],
      note: 'Illustrative. Your term sheet is the rate. Leave burn at 0 for the bank line only.',
    },
    sources: [
      {
        label: 'OCC Comptroller’s Handbook, Commercial Real Estate Lending',
        url: 'https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/pub-ch-commercial-real-estate.pdf',
        note: 'Interest reserve should cover interest through anticipated completion and sale. Opened 2026-12-21.',
      },
      {
        label: 'FDIC RMS Manual, Construction and Land Development Lending',
        url: 'https://www.fdic.gov/risk-management-manual-examination-policies/construction-and-land-development-lending.pdf',
        note: 'Examiners ask whether reserve extensions have a realistic completion date. Opened 2026-12-21.',
      },
    ],
    faqs: [
      {
        q: 'How do you calculate monthly construction-loan interest?',
        a: 'Monthly interest is loan amount × (annual rate ÷ 100) ÷ 12. A $12M loan at 8% is $80,000 a month to the bank. The formula treats the full loan as outstanding so you can size delay. Construction loans usually accrue on what has been drawn.',
      },
      {
        q: 'Does that number include marketing and ops?',
        a: 'Interest is only the bank line. Ads, brokers, and ops keep running until units are gone. Add that monthly burn on top. Leave burn at 0 if you only want the bank line. The calculator models both.',
      },
      {
        q: 'How much is three extra months on a $10–15 million loan?',
        a: 'At 8%, three months of interest is about $200k–$300k. Add marketing and ops for those months. Illustrative: $12M at 8% is $240,000 of interest. Plus a $15k monthly burn is $285,000.',
      },
      {
        q: 'Is this the same as a construction-loan draw schedule?',
        a: 'No. A draw schedule shows interest as you pull during the build. This method sizes extra months of delay after you already know the loan. Use it when sell-out or the build slips, not as a replacement for your lender’s draw model.',
      },
    ],
  },
  {
    slug: 'digital-twin-pre-construction',
    tag: 'Digital twin',
    h1: 'What is a digital twin for pre-construction?',
    description:
      'In pre-construction sales, a digital twin is the live building on the project website: every unit, live price, live availability. Before anything is built. It is not a BIM model for the construction team, and it is not a scan of a finished space.',
    answer:
      'In pre-construction sales, a digital twin is the live building a buyer can walk on their phone before a brick is laid. Every unit. Live price. Live availability. Architects often mean a BIM model for the construction team. That is a different job, and mixing them leaves you with nothing a buyer can pick tonight.',
    datePublished: '2026-09-08',
    dateModified: '2026-12-27',
    ctaLead: 'If buyers cannot pick a live unit, those months are already on the loan.',
    ctaTitle: 'What does waiting on a live unit cost you?',
    takeaways: [
      'A sales digital twin is the live building on the project website. It is not a BIM model for the construction team.',
      'A rendering is a still of the look. A scan is of a space that already exists.',
      'The test is whether a buyer can pick a specific unit at a live price tonight.',
    ],
    pullQuote: 'A construction model does not sell a unit.',
    workedExample: {
      title: 'Illustrative: BIM exists, buyers still cannot pick',
      rows: [
        'Construction team has a BIM model. Sales office is not open. Buyers get a rendering pack and a request button.',
        'Forty weekend visitors. Zero can click 4B at today’s price. Forty names, zero units.',
        'Same forty with a sales twin on the site: eleven open a specific unit at live price. Follow-up goes out that night with that unit.',
        'Method: count unit-level opens with live price seen before a sales office exists, not whether a construction model is on disk.',
      ],
      note: 'Illustrative. A BIM file is not a qualifying contract. Size extra months from your loan.',
    },
    sources: [
      {
        label: 'NIST, Framework for a Digital Twin in Manufacturing',
        url: 'https://www.nist.gov/publications/framework-digital-twin-manufacturing',
        note: 'Engineering twin of a physical system. That is the construction and operations job, not a sales floor. Opened 2026-12-27.',
      },
      {
        label: 'OCC Comptroller’s Handbook, Commercial Real Estate Lending',
        url: 'https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/pub-ch-commercial-real-estate.pdf',
        note: 'Presale requirements, bona fide deposits, limits on unsold speculative units. A construction model does not produce a qualifying contract. Opened 2026-12-27.',
      },
    ],
    faqs: [
      {
        q: 'What is a digital twin for pre-construction?',
        a: 'In pre-construction sales, a digital twin is the live building a buyer can walk on their phone before a brick is laid. Every unit. Live price. Live availability. Architects often mean a BIM model for the construction team. That is a different job.',
      },
      {
        q: 'Is a digital twin the same as a 3D rendering?',
        a: 'No. A rendering is a still of the look. A digital twin has to answer which unit, at what price, and whether it is still open.',
      },
      {
        q: 'Is a digital twin the same as a 3D scan of a finished building?',
        a: 'No. A scan is of a space that already exists. Pre-construction needs units that do not exist yet.',
      },
      {
        q: 'Is a digital twin the same as a virtual showroom?',
        a: 'Close, but not the same phrase. Virtual showroom is the sales gallery on the website. Digital twin is the live building inside it. Floors, units, price, availability.',
      },
    ],
  },
  {
    slug: 'follow-up-pre-construction-buyers',
    tag: 'Follow-up',
    h1: 'What should follow-up look like after a pre-construction buyer shows interest?',
    description:
      'After a pre-construction buyer shows interest, follow-up should go out the same night with the unit they looked at, not a generic pack on Monday. During the build they need something to come back to. The sales team should already know which unit before they call.',
    answer:
      'Follow-up is what happens after a buyer shows interest. The same night, not Monday. They should get the unit they looked at, not a generic pack. During the build they need that unit to still be there. Your sales team should already know which one before they call.',
    datePublished: '2026-09-08',
    dateModified: '2026-12-21',
    faqs: [
      {
        q: 'When should follow-up go out after a unit request?',
        a: 'The same night. A buyer who looked at 11pm is cold by Monday if nothing came back.',
      },
      {
        q: 'What should the follow-up actually include?',
        a: 'The unit they picked, live availability, and a way back into it. A PDF from month one will not hold them through the build.',
      },
      {
        q: 'What should the sales team know before they call?',
        a: 'Which unit. How far the buyer went. Whether they are still looking. Calling without that is a cold call with a nicer title.',
      },
    ],
  },
  {
    slug: 'construction-loan-presale-requirement',
    tag: 'Presale',
    h1: 'How many units do you need to pre-sell before a construction lender funds?',
    description:
      'US construction lenders commonly want 50–70% of project revenue under qualifying contracts before they fund. That is a dollar line, not a unit count, and not Fannie Mae’s 50% test for unit-buyer mortgages.',
    answer:
      'US construction lenders commonly want 50–70% of project revenue under qualifying contracts before they fund. Count dollars from contracts the lender will take, not a round unit count. Fannie Mae’s 50% conveyed or under-contract test is for unit-buyer mortgages. It is not the construction draw.',
    datePublished: '2026-09-08',
    dateModified: '2026-12-07',
    ctaLead: 'If the dollar line is still open, those months are already on the loan.',
    ctaTitle: 'Run the months against your construction loan.',
    takeaways: [
      'Construction lenders typically want 50–70% of project revenue under qualifying contracts, not a unit count.',
      'Fannie Mae’s 50% test is for unit-buyer mortgages. It is not the construction draw.',
      'Convert the percent to dollars, keep only contracts the lender will take, then map the stack.',
    ],
    pullQuote: 'Count dollars from contracts the lender will take, not a round unit count.',
    workedExample: {
      title: 'Illustrative: dollars, then units',
      rows: [
        'Sell-out $14.4M. Lender wants 60%. Line = $8.64M, not 17 of 28 units.',
        '14 studios at $400k = $5.6M. Half the stack, 39% of revenue. Missed.',
        '4 penthouses + 8 mid-floor = $7.76M. 43% of units, 54% of revenue. Still short.',
        'Gap = $880k. About two more mid-floor contracts at $520k.',
      ],
      note: 'Method: (lender percent × sell-out) − qualifying revenue already in. Then map leftover dollars to open units.',
    },
    sources: [
      {
        label: 'Fannie Mae Selling Guide B4-2.2-03, Full Review for new condo projects',
        url: 'https://selling-guide.fanniemae.com/sel/b4-2.2-03/full-review-additional-eligibility-requirements-units-new-and-newly-converted-condo-projects',
        note: '50% conveyed or under contract to principal-residence or second-home purchasers. Unit-buyer mortgages, not the construction draw. Opened 2026-12-07.',
      },
    ],
    faqs: [
      {
        q: 'How many units do you need to pre-sell before a construction lender funds?',
        a: 'Enough that qualifying contracts cover the percent of project revenue on your term sheet. Many US lenders look for roughly 50–70% of revenue. That is a dollar line, not a unit count. Your sheet is the number that counts.',
      },
      {
        q: 'What is the typical presale percentage for a construction loan in Florida?',
        a: 'Many Florida construction lenders still look for roughly 50–70% of revenue under contract. Your term sheet is the number that counts. The range is a market pattern, not a statute.',
      },
      {
        q: 'Is Fannie Mae’s 50% the same test as a construction lender’s presale?',
        a: 'No. Fannie’s 50% is share of units conveyed or under contract to principal-residence or second-home purchasers, so unit-buyers can get those mortgages. Construction lenders want a share of project revenue under qualifying contracts. Keep them separate.',
      },
      {
        q: 'Can you hit 50% of units and still miss the construction draw?',
        a: 'Yes. If cheaper units sell first, unit count runs ahead of revenue. Illustrative: 14 studios at $400k on a $14.4M sell-out is 50% of a 28-unit stack and only 39% of revenue. Convert the lender percent to dollars, then map the stack.',
      },
    ],
  },
  {
    slug: 'virtual-showroom-pre-construction',
    tag: 'Virtual showroom',
    h1: 'What is a virtual showroom for pre-construction?',
    description:
      'A virtual showroom for pre-construction is the sales gallery on the website: every unit from a phone, live price and availability, then the sales team only calls people who are ready.',
    answer:
      'A virtual showroom for pre-construction is the sales gallery on the website. Buyers walk floors and pick a unit from their phone with live price and availability. Follow-up runs so your sales team only calls people who are ready.',
    datePublished: '2026-09-08',
    dateModified: '2026-11-30',
    faqs: [
      {
        q: 'How does a virtual showroom work for pre-construction sales?',
        a: 'The buyer opens the project site, explores units that are not built yet, sees live price and availability, and leaves a trail your sales team can use. No app. No waiting until Monday.',
      },
      {
        q: 'Is this the same as a 3D scan of a finished building?',
        a: 'No. A scan is of a space that already exists. Pre-construction needs a live inventory of units that do not exist yet, wired to price and availability.',
      },
      {
        q: 'Do boutique residential projects need enterprise sales-gallery software?',
        a: 'Usually not. Those stacks are built for bigger operators. A boutique residential project needs buyers to pick a unit on the site, and a sales team that already knows who is ready.',
      },
    ],
  },
  {
    slug: 'interactive-floor-plan-vs-pdf',
    tag: 'Floor plan',
    h1: 'Interactive floor plan vs a PDF',
    description:
      'A PDF floor plan is a static file. An interactive floor plan lets a buyer click a unit, see live availability and price, and leave a trail your sales team can use before they call.',
    answer:
      'A PDF floor plan is a file. An interactive floor plan lets a buyer click a unit, see live availability and price, and leave a trail. Your sales team then calls people who already picked something, not people who only opened a file.',
    datePublished: '2026-09-08',
    dateModified: '2026-10-20',
    faqs: [
      {
        q: 'What can a buyer do on an interactive floor plan that they cannot do on a PDF?',
        a: 'Click a specific unit, see if it is still available, see the price, and show your sales team which one they want. A PDF cannot do any of that without a callback.',
      },
      {
        q: 'Is this stacking-plan software like Spark.re?',
        a: 'No. Spark.re is inventory and CRM for the sales team. The interactive floor plan is what the buyer uses on the project website. They are different jobs.',
      },
      {
        q: 'Does this replace renderings?',
        a: 'No. Renderings still sell the look. The floor plan has to answer which unit, at what price, and whether it is still open.',
      },
    ],
  },
  {
    slug: 'sell-pre-construction-condos-faster',
    tag: 'Sell-out',
    h1: 'How to sell pre-construction condos faster',
    description:
      'Sell pre-construction condos faster when a buyer can pick a unit tonight from their phone, follow-up goes out the same night, and the sales team already knows which one. Missing any of those three is extra months, not a rendering problem.',
    answer:
      'Sell pre-construction condos faster when a buyer can pick a unit tonight from their phone, follow-up goes out the same night with that unit, and the sales team already knows which one before they call. Missing any of those three is extra months. The scoreboard is months you still pay, not more renderings.',
    datePublished: '2026-09-08',
    dateModified: '2026-12-13',
    ctaLead: 'The three-part sequence is how months come off. The calculator sizes the ones you still pay.',
    ctaTitle: 'See what a slipped sell-out month costs you.',
    related: [
      'how-long-sell-out-20-40-unit-condo',
      'follow-up-pre-construction-buyers',
      'interactive-floor-plan-vs-pdf',
    ],
    takeaways: [
      'Three pieces: pick a unit tonight, same-night follow-up, sales team already knows which one.',
      'More renderings do not shorten sell-out. They sell the look.',
      'Extra months are the scoreboard. Size them from your loan.',
    ],
    pullQuote: 'Missing any of those three is extra months.',
    workedExample: {
      title: 'Illustrative: four months until a buyer can commit',
      rows: [
        'Sales office opens in month 4. Until then buyers only get a PDF.',
        'Qualifying contracts cannot land until someone can pick a unit and sign.',
        'Those four months sit on the loan before the first clock starts.',
        'Method: months until a buyer can pick a live unit = months you pay before the draw can move.',
      ],
      note: 'Illustrative. Your term sheet is the percent. Size the months from your loan.',
    },
    sources: [
      {
        label: 'OCC Comptroller’s Handbook, Commercial Real Estate Lending',
        url: 'https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/pub-ch-commercial-real-estate.pdf',
        note: 'Presale requirements, bona fide deposits, limits on unsold speculative units. Pace is project-specific. Opened 2026-12-13.',
      },
    ],
    faqs: [
      {
        q: 'How to sell pre-construction condos faster?',
        a: 'A buyer picks a unit tonight from their phone, follow-up goes out the same night with that unit, and the sales team already knows which one before they call. Missing any of those three is extra months. More renderings do not close that gap.',
      },
      {
        q: 'Do more renderings shorten sell-out?',
        a: 'No. Renderings sell the look of a building that does not exist yet. Sell-out shortens when a buyer can pick a live unit, get it back the same night, and take a call from a sales team that already knows which one.',
      },
      {
        q: 'How long does it take to sell out a 20–40 unit condo building?',
        a: 'There is no honest single month-count. Time two clocks: qualifying revenue so the lender funds, then the last unit. This page is whether those clocks can start. Extra months are the scoreboard. Size them from your loan.',
      },
      {
        q: 'What happens if follow-up waits until Monday?',
        a: 'A buyer who picked a unit on Saturday is cold by Monday if nothing came back. Same-night follow-up is that unit, live availability, and a way back into it. A generic pack on Monday is not that.',
      },
    ],
  },
  {
    slug: 'boutique-website-besides-renderings',
    tag: 'Website',
    h1: 'What does a boutique developer website need besides renderings?',
    description:
      'A boutique developer website still needs renderings for the look. It also needs live units, live price, a way to pick one tonight, and a path into the tools the sales team already uses.',
    answer:
      'Renderings sell the look. A boutique residential project website also needs live units, live price, a way to pick one tonight, and a path into the tools the sales team already uses. Pictures without that do not tell anyone who is ready. Extra months of the loan keep running until someone can actually commit.',
    datePublished: '2026-09-13',
    dateModified: '2026-12-21',
    ctaLead: 'If the site is only pictures, those months are already on the loan.',
    ctaTitle: 'See what a slipped month costs you.',
    takeaways: [
      'Renderings sell the look. The site still has to let a buyer pick a live unit tonight.',
      'Live price and availability sit next to the stills, not in a Monday email.',
      'A form fill is a name. A unit click is the briefing the sales team needs.',
    ],
    pullQuote: 'Pictures without a live unit leave the sales team guessing.',
    workedExample: {
      title: 'Illustrative: pictures-only weekend vs live units',
      rows: [
        'Forty visitors. Site is renderings plus a request button. Forty form fills, zero units picked.',
        'Sales team calls the forty. Every call starts with which unit they wanted. Most do not remember a number.',
        'Same forty with live units: twelve click 4B or 7A at today’s price. Follow-up goes out that night with that unit.',
        'Method: count unit-level opens with live price seen, not form fills.',
      ],
      note: 'Illustrative. Your CRM fields are the ones that matter. Put the unit in the tools the sales team already opens.',
    },
    sources: [
      {
        label: 'OCC Comptroller’s Handbook, Commercial Real Estate Lending',
        url: 'https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/pub-ch-commercial-real-estate.pdf',
        note: 'Presale requirements, bona fide deposits, limits on unsold speculative units. A rendering gallery does not produce a qualifying contract. Opened 2026-12-21.',
      },
    ],
    faqs: [
      {
        q: 'What does a boutique developer website need besides renderings?',
        a: 'Live units, live price, a way to pick one tonight, and a path into the tools the sales team already uses. Renderings still sell the look. They do not tell anyone who is ready.',
      },
      {
        q: 'Why are renderings not enough on a boutique pre-construction website?',
        a: 'A still cannot tell anyone which unit is open, what it costs today, or whether the person who stared at 4B is ready for a call. A rendering pack plus a request button is still pictures. The sales team gets a name, not a briefing.',
      },
      {
        q: 'Can a buyer pick a specific unit tonight if the site is only pictures?',
        a: 'No. If they have to wait for a PDF, or for someone to email a packet on Monday, they wait. Some of them do not come back. A request button under a pretty image is not a unit pick.',
      },
      {
        q: 'What should the sales team see besides a name and a phone number?',
        a: 'Which unit they looked at, whether it is still open and at what price, how far they went, and whether they came back. A form fill is a contact. A unit click is the briefing.',
      },
    ],
  },
  {
    slug: 'how-long-sell-out-20-40-unit-condo',
    tag: 'Timeline',
    h1: 'How long does it take to sell out a 20–40 unit condo building?',
    description:
      'There is no honest single month-count for every 20–40 unit condo. Time two clocks: 50–70% of revenue under qualifying contracts so the lender funds, then the last unit so the loan comes off. Extra months are the scoreboard, not a units-per-month sticker from another building.',
    answer:
      'There is no honest single month-count for every 20–40 unit condo. Price, location, and whether buyers can commit before a sales office exists all move it. Time two clocks: the lender’s 50–70% of revenue under qualifying contracts, then the last unit. Extra months are the scoreboard. A units-per-month sticker from another building is a guess.',
    datePublished: '2026-09-20',
    dateModified: '2026-12-07',
    ctaLead: 'If either clock is slipping, those months are already on the loan.',
    ctaTitle: 'What do extra sell-out months cost on your numbers?',
    takeaways: [
      'Two clocks: qualifying revenue so the lender funds, then the last unit.',
      'There is no honest month-count sticker for every 20–40 unit building.',
      'Leftover revenue after the draw is still months on the loan.',
    ],
    pullQuote: 'Selling out is two clocks. Hitting the draw is not the last unit.',
    workedExample: {
      title: 'Illustrative: two clocks on a $14.4M stack',
      rows: [
        'Sell-out $14.4M. Lender line 60% = $8.64M in qualifying contracts.',
        'Clock 1 hits in month 8. Leftover = $14.4M × 40% = $5.76M still open.',
        'Clock 2, the last unit, lands in month 14. Six months after the draw still burn.',
        'Method: leftover after the draw = sell-out × (1 − lender percent).',
      ],
      note: 'Illustrative. Your term sheet is the percent. Size months from your loan.',
    },
    sources: [
      {
        label: 'OCC Comptroller’s Handbook, Commercial Real Estate Lending',
        url: 'https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/pub-ch-commercial-real-estate.pdf',
        note: 'Presale requirements, bona fide deposits, limits on unsold speculative units. Pace is project-specific. Opened 2026-12-07.',
      },
      {
        label: 'Fannie Mae Selling Guide B4-2.2-03, Full Review for new condo projects',
        url: 'https://selling-guide.fanniemae.com/sel/b4-2.2-03/full-review-additional-eligibility-requirements-units-new-and-newly-converted-condo-projects',
        note: '50% conveyed or under contract to principal-residence or second-home purchasers. Unit-buyer mortgages, not the construction draw. Opened 2026-12-07.',
      },
    ],
    faqs: [
      {
        q: 'How long does it take to sell out a 20–40 unit condo building?',
        a: 'There is no honest single month-count. Time two clocks: 50–70% of revenue under qualifying contracts so the lender funds, then the last unit. Extra months are the scoreboard, not a units-per-month sticker from another building. Size those months from your loan.',
      },
      {
        q: 'What is the difference between the lender’s presale line and selling out?',
        a: 'The presale line is usually 50–70% of project revenue under qualifying contracts. That is when many construction lenders fund. Selling out is the last unit. Both clocks burn extra months if they slip. Fannie Mae’s 50% test is a third clock, for unit-buyer mortgages.',
      },
      {
        q: 'Can you use a published units-per-month rate instead?',
        a: 'Not as a rule for your building. Comps in your submarket are evidence for your lender. A number copied from a different project is a guess. Use extra months on your loan as the scoreboard. Run the calculator.',
      },
      {
        q: 'What happens if you hit the draw and leftover units stall?',
        a: 'The loan is still on. Leftover revenue after the draw is (1 − lender percent) × project sell-out. On an illustrative $14.4M sell-out with a 60% line, $5.76M is still open. Those leftover units still have a month count.',
      },
    ],
  },
  {
    slug: 'what-sales-team-should-know-before-calling',
    tag: 'Sales team',
    h1: 'What should a sales team know before they call a condo buyer?',
    description:
      'Before they pick up, the sales team should already know which unit the buyer looked at, whether it is still open and at what price, how far they went, and whether they came back. A name and a phone number is not that briefing.',
    answer:
      'Before they pick up, the sales team should already know which unit the buyer looked at, whether it is still open and at what price, how far they went, and whether they came back. A name and a phone number is not that picture. Calling without it is a cold call.',
    datePublished: '2026-10-04',
    dateModified: '2026-12-07',
    ctaLead: 'Cold calls stretch sell-out. Extra months are already on the loan.',
    ctaTitle: 'What does a month of cold calls cost you?',
    takeaways: [
      'A CRM name and phone is a contact. The briefing is unit, live status, depth, and return.',
      'The unit trail starts on an interactive floor plan, not a PDF package.',
      'Rank who to call by return visits and unit-level depth, not who filled the form last.',
    ],
    pullQuote: 'A name and a phone number is not the briefing.',
    workedExample: {
      title: 'Illustrative: ranked list vs contact list',
      rows: [
        'Forty form fills this week. Twelve opened a specific unit and saw a live price.',
        'Of those twelve, four came back a second time. Those four are the first dials.',
        'The other twenty-eight are a contact list. Call them after the ranked four, not instead of them.',
        'Method: filter by unit opened + live price seen + return visit. Then dial in that order.',
      ],
      note: 'Illustrative ranking. Your CRM fields are the ones that matter. Put the unit in the tools the sales team already opens.',
    },
    sources: [
      {
        label: 'OCC Comptroller’s Handbook, Commercial Real Estate Lending',
        url: 'https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/pub-ch-commercial-real-estate.pdf',
        note: 'Presale and unit-release requirements, bona fide commitments with meaningful deposits, and limits on unsold speculative units. Cold calls that never become qualifying contracts do not move that line. Opened 2026-12-07.',
      },
    ],
    faqs: [
      {
        q: 'What should a sales team know before they call a condo buyer?',
        a: 'Which unit they looked at, whether it is still open and at what price, how far they went, and whether they came back. A name and a phone number is not that picture.',
      },
      {
        q: 'Is a CRM contact enough before the call?',
        a: 'No. A CRM row with a name and “interested” is a contact. The sales team still needs the unit in the tools they already use. Otherwise the first minute is “so what were you looking at?”',
      },
      {
        q: 'Where does the unit trail come from?',
        a: 'From the project website. An interactive floor plan lets the buyer click a unit and leave a path. A PDF cannot. Same-night follow-up locks that picture before they go cold.',
      },
      {
        q: 'Why does this matter on a boutique residential project?',
        a: 'Cold calls stretch sell-out. Extra months are interest plus ads and ops. Size the month from your loan. See how much an extra month costs for the interest method.',
      },
    ],
  },
  {
    slug: 'keep-pre-construction-buyers-from-backing-out',
    tag: 'During the build',
    h1: 'How to keep pre-construction buyers from backing out during the build',
    description:
      'A reserved buyer still has to live through the build. They stay if they can reopen their unit at live price, follow-up did not die after night one, and the sales team already knows which one. A PDF from week one will not hold them.',
    answer:
      'A reserved buyer still has to live through the build. They stay if they can reopen their unit at live price, follow-up did not die after night one, and the sales team already knows which one. A PDF from week one will not hold them. A walk-away in the qualifying count is a hole in the draw.',
    datePublished: '2026-10-11',
    dateModified: '2026-12-07',
    ctaLead: 'If a cancellation slips the draw, those months are already on the loan.',
    ctaTitle: 'What does a hole in the presale line cost you?',
    takeaways: [
      'A Florida reservation deposit refunds on written request. It is not a qualifying contract.',
      'A walk-away in the qualifying count is a hole in the dollar line, not a free retry.',
      'Hold them with the live unit, follow-up that did not stop, and a sales team that already knows which one.',
    ],
    sources: [
      {
        label: 'Florida Statutes § 718.503 (2025), Developer disclosure prior to sale; voidability',
        url: 'https://www.flsenate.gov/Laws/Statutes/2025/718.503',
        note: 'A Florida residential condo purchase contract is voidable for 15 days after the buyer executes it and receives the required documents. Waiver has no effect. That is the first window, not the whole build. Opened 2026-12-07.',
      },
      {
        label: 'Florida Statutes § 718.202 (2025), Sales or reservation deposits prior to closing',
        url: 'https://www.flsenate.gov/Laws/Statutes/2025/718.202',
        note: 'Reservation deposits sit in escrow and refund in full on written request. A reservation is not a qualifying presale. Opened 2026-12-07.',
      },
    ],
    faqs: [
      {
        q: 'How to keep pre-construction buyers from backing out during the build?',
        a: 'Their unit stays on the site. Live price, still open. Follow-up does not stop after the first night. The sales team already knows which unit before they call. A PDF from week one will not hold them. A walk-away that was in the qualifying count is a hole in the draw.',
      },
      {
        q: 'Is same-night follow-up enough to hold them through the build?',
        a: 'It starts the picture. The months of the build still need the live unit and a sales team that knows which one. Follow-up that dies after night one is how they go cold in month four.',
      },
      {
        q: 'Do Florida condo buyers have a right to cancel after they sign?',
        a: 'Yes, for a window. A Florida residential condo contract is voidable for 15 days after the buyer executes it and receives the required documents. A reservation deposit is refunded in full on written request. The months after that window closes are not a statute. They are whether they can still reopen their unit.',
      },
      {
        q: 'What does a cancellation do to the construction-loan presale count?',
        a: 'A walk-away that was in the qualifying count is a hole in the dollar line. Subtract those contract prices from the qualifying sum and compare what is left to the lender percent times sell-out. Two walked contracts can put you back under a line you already briefed as hit.',
      },
    ],
  },
  {
    slug: 'why-construction-lenders-care-about-presales',
    tag: 'Lenders',
    h1: 'Why do construction lenders care about presales?',
    description:
      'Construction lenders fund the build and get repaid when units close. Unsold units are leftover exposure on their book. Qualifying contracts shrink that leftover. Until that line they will not fund.',
    answer:
      'Construction lenders fund the build and get repaid when units close. Unsold units are leftover exposure on their book. Qualifying contracts with deposits they will count shrink that leftover. Until that line they will not fund, and you keep paying interest and marketing with no draw. That percent tests leftover risk, not unit count.',
    datePublished: '2026-10-18',
    dateModified: '2026-11-15',
    ctaLead: 'Leftover exposure is months you still pay. Put your loan numbers on the calculator.',
    ctaTitle: 'What does waiting on the draw cost you?',
    takeaways: [
      'Unsold units are leftover exposure the construction lender has to live with after they fund.',
      'Qualifying contracts shrink that leftover. Soft holds do not.',
      'Fannie’s 50% is for unit-buyer mortgages. It is not this draw.',
    ],
    sources: [
      {
        label: 'OCC Comptroller’s Handbook, Commercial Real Estate Lending',
        url: 'https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/pub-ch-commercial-real-estate.pdf',
        note: 'Presale and unit-release requirements, limits on unsold speculative units, and bona fide commitments with meaningful deposits. Opened 2026-11-15.',
      },
      {
        label:
          'Fannie Mae Selling Guide, Full Review: Additional Eligibility Requirements for Units in New and Newly Converted Condo Projects',
        url: 'https://selling-guide.fanniemae.com/sel/b4-2.2-03/full-review-additional-eligibility-requirements-units-new-and-newly-converted-condo-projects',
        note: 'At least 50% of units conveyed or under contract to principal-residence or second-home purchasers. That test is for unit-buyer mortgages, not the construction draw. Opened 2026-11-15.',
      },
    ],
    faqs: [
      {
        q: 'Why do construction lenders care about presales?',
        a: 'They fund the build and get repaid when units close. Presales they will count shrink leftover exposure they would otherwise carry. A list of names without a binding contract and a meaningful deposit usually does not do that.',
      },
      {
        q: 'Is this the same as Fannie Mae’s 50%?',
        a: 'No. Fannie’s 50% is share of units conveyed or under contract to principal-residence or second-home purchasers, so unit-buyers can get those mortgages. Construction lenders care about leftover risk on the build: share of project revenue under qualifying contracts. Keep them separate.',
      },
      {
        q: 'What is leftover exposure after they fund?',
        a: 'Project sell-out revenue minus the qualifying contracts they counted. On an illustrative $12M sell-out with a 50% line, they fund when $6M is under those contracts. The other $6M is leftover they agreed to live with.',
      },
      {
        q: 'Do more presales always mean a cheaper construction loan?',
        a: 'Not automatically. Some private lenders will fund with fewer presales and price the extra leftover risk. Your term sheet is the deal. More qualifying contracts still cut leftover. They do not rewrite the rate by themselves.',
      },
    ],
  },
  {
    slug: 'how-fast-pre-sell-construction-loan-draw',
    tag: 'Presale pace',
    h1: 'How fast do you need to pre-sell to hit a construction loan draw?',
    description:
      'How fast you need to pre-sell to hit a construction loan draw is remaining qualifying revenue ÷ months left on the term sheet. Convert the lender percent to dollars. Soft holds do not count.',
    answer:
      'How fast you need to pre-sell to hit a construction loan draw is remaining qualifying revenue divided by months left on the term sheet. Convert the lender percent to dollars, keep only contracts they will count, then divide by months left. Soft holds do not count. A units-per-month sticker from another building is a guess.',
    datePublished: '2026-10-20',
    dateModified: '2026-12-14',
    ctaLead: 'If the monthly pace is slipping, those months are already on the loan.',
    ctaTitle: 'What does a slipped draw month cost you?',
    takeaways: [
      'Pace is remaining qualifying dollars ÷ months left on the sheet, not a units-per-month sticker.',
      'Convert the lender percent to a dollar line, then filter contracts they will count.',
      'Illustrative: 50% of a $12M sell-out with six months left is about $1M a month in qualifying contracts.',
    ],
    pullQuote: 'Pace is remaining qualifying dollars divided by months left, not a unit count.',
    workedExample: {
      title: 'Illustrative: dollar pace',
      rows: [
        '$12M sell-out. Lender line: 50% = $6M in qualifying contracts.',
        'Six months left on the sheet. Pace = $6M ÷ 6 = $1M a month.',
        'If $2.4M is already in, remaining = $3.6M. Pace = $600k a month.',
        'At $520k mid-floor prices, $1M a month is about two qualifying contracts.',
      ],
      note: 'Illustrative. Method: (presale percent × project revenue − qualifying revenue already in) ÷ months left.',
    },
    sources: [
      {
        label: 'OCC Comptroller’s Handbook, Commercial Real Estate Lending',
        url: 'https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/pub-ch-commercial-real-estate.pdf',
        note: 'Presale and unit-release requirements, and bona fide commitments with meaningful deposits. Soft holds are not that. Opened 2026-12-14.',
      },
    ],
    faqs: [
      {
        q: 'How fast do you need to pre-sell to hit a construction loan draw?',
        a: 'Fast enough that qualifying contracts, at the prices in your stack, hit the lender’s share of project revenue before the window on the term sheet closes. Convert the percent to dollars, then to contracts they will count. Soft holds do not count.',
      },
      {
        q: 'Can you use a units-per-month absorption rate?',
        a: 'Not as a rule for your building. Comps in your submarket are evidence for your lender. A number copied from a different project is a guess. Pace is remaining qualifying dollars divided by months left on the sheet.',
      },
      {
        q: 'How do you convert the presale percent into a monthly pace?',
        a: 'Take the percent on your term sheet, multiply by project sell-out revenue, keep only contracts the lender will count, then divide remaining dollars by months left. Example: 50% of a $12M sell-out is $6M. Six months left is about $1M a month in qualifying contracts.',
      },
      {
        q: 'Is the draw pace the same as selling out?',
        a: 'No. The draw pace is the first clock: qualifying revenue so the lender funds. Selling out is the last unit. Both clocks burn extra months if they slip.',
      },
    ],
  },
  {
    slug: 'sell-last-units-pre-construction-condo',
    tag: 'Last units',
    h1: 'How do you sell the last units in a pre-construction condo?',
    description:
      'The last units are leftover views and leftover prices after the first wave is gone. They sell when what is still open stays live on the site, and the sales team calls people who already looked at those leftovers.',
    answer:
      'The last units are leftover views and leftover prices after the first wave is gone. They do not sell from a PDF of floors that already closed. Keep what is still open live on the site. The sales team should call people who already looked at those leftovers, not a month-one list.',
    datePublished: '2026-10-25',
    dateModified: '2026-12-21',
    faqs: [
      {
        q: 'How do you sell the last units in a pre-construction condo?',
        a: 'Keep what is still open live on the site at today’s price. The ones that closed stay closed. The sales team calls people who already looked at a leftover unit, not a list from the launch party.',
      },
      {
        q: 'Why do the last units stall after the first wave?',
        a: 'The first wave takes the best views, friends and family, and early prices. A PDF from month one still shows floors that already closed. A buyer in month seven cannot tell what is actually open.',
      },
      {
        q: 'What do leftover units still cost after the construction draw?',
        a: 'After the lender funds, leftover revenue is still on the loan. Method: (1 − lender percent) × project revenue. A $12M sell-out with a 50% line still has $6M to close.',
      },
    ],
  },
  {
    slug: 'what-counts-qualifying-presale-construction-loan',
    tag: 'Qualifying presale',
    h1: 'What counts as a qualifying presale for a construction loan?',
    description:
      'A qualifying presale is a binding purchase contract with a deposit the construction lender will recognize, from a buyer they will count. Reservations and related-party deals usually drop out. The 50–70% line is percent of revenue from those contracts.',
    answer:
      'A qualifying presale is a binding purchase contract with a deposit the construction lender will recognize, from a buyer they will count. Reservations, letters of intent, and related-party deals usually drop out. Ask the lender in writing. The 50–70% line is percent of revenue from those contracts, not a unit count.',
    datePublished: '2026-11-01',
    dateModified: '2026-11-12',
    faqs: [
      {
        q: 'What counts as a qualifying presale for a construction loan?',
        a: 'Usually a binding purchase contract with a deposit the lender will recognize, from a buyer they will count. Reservations, letters of intent, and related-party deals usually drop out. Ask the lender in writing. The 50–70% line is percent of revenue from those contracts, not a unit count.',
      },
      {
        q: 'Do reservations count toward the construction loan presale?',
        a: 'Usually not. A reservation or letter of intent can convert. Until it is a binding contract with a held deposit, it does not move the construction draw. Ask whether those are in or out on your sheet.',
      },
      {
        q: 'How do you score qualifying presales against the revenue line?',
        a: 'Keep only contracts that survive the filter, sum those prices, and divide by project sell-out revenue. Example: ten qualifying contracts at $4.2M on a $12M sell-out is 35%, not a unit count.',
      },
    ],
  },
]
