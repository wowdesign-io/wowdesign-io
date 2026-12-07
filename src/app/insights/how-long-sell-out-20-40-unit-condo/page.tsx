import type { Metadata } from 'next'
import InsightsArticle from '@/components/InsightsArticle'
import { getInsight } from '@/lib/insights'
import { SITE } from '@/lib/site'

const article = getInsight('how-long-sell-out-20-40-unit-condo')
const url = `${SITE}/insights/${article.slug}`

export const metadata: Metadata = {
  title: article.h1,
  description: article.description,
  alternates: { canonical: url },
  openGraph: {
    title: article.h1,
    description: article.description,
    url,
    type: 'article',
  },
  twitter: {
    title: article.h1,
    description: article.description,
  },
}

export default function Page() {
  return (
    <InsightsArticle article={article}>
      <p>
        There is no honest single month-count for every 20–40 unit condo. A 24-unit building next to
        proven comps is not a 40-unit project at a new price. Anyone publishing &ldquo;six
        months&rdquo; as a rule is guessing. The method is two clocks on your stack, not a
        units-per-month sticker. See{' '}
        <a href="/insights/how-fast-pre-sell-construction-loan-draw">
          how fast you need to pre-sell to hit the construction draw
        </a>{' '}
        for the monthly pace on the first clock. See{' '}
        <a href="/insights/sell-pre-construction-condos-faster">
          how to sell pre-construction condos faster
        </a>{' '}
        for the sequence that takes months off.
      </p>
      <h2>Why is there no honest month-count for every 20–40 unit condo?</h2>
      <p>
        A boutique residential stack is small enough that one price miss, one leftover view, or one
        stalled penthouse changes the month count. A 200-unit operator can hide that. You cannot.
        Submarket comps are evidence for your lender. A number copied from a different city is not
        your timeline. Price versus nearby inventory is the first mover. Location is the second.
      </p>
      <p>
        The third mover is whether a buyer can commit before anyone is in a sales office: live unit,
        live price, live availability, from their phone. If they have to wait for Monday, they wait.
        That wait is months. Do not brief the sales team from a sticker you saw on a webinar. Brief
        them from your two clocks.
      </p>
      <h2>What are the two clocks you actually time?</h2>
      <p>
        Selling out is not one date. The first clock is the construction lender: commonly 50–70% of
        project revenue under qualifying contracts before they fund. Count dollars they will take,
        not a round unit count. Your term sheet is the number that counts. See{' '}
        <a href="/insights/construction-loan-presale-requirement">
          how many units you need to pre-sell
        </a>
        . For why they wait, see{' '}
        <a href="/insights/why-construction-lenders-care-about-presales">
          why construction lenders care about presales
        </a>
        .
      </p>
      <p>
        The second clock is the last unit. Until every unit is gone, the loan and the ads keep
        running. Hitting the draw early and then sitting with leftovers is still extra months. See{' '}
        <a href="/insights/sell-last-units-pre-construction-condo">how you sell those last units</a>
        . Fannie Mae&apos;s 50% conveyed or under-contract test is for unit-buyer mortgages. It is
        not the construction draw and not sell-out.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Clock</th>
              <th>What it is</th>
              <th>Why it matters</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>The draw</td>
              <td>50–70% of revenue under qualifying contracts</td>
              <td>The lender funds</td>
            </tr>
            <tr>
              <td>The last unit</td>
              <td>Every unit closed</td>
              <td>The loan comes off</td>
            </tr>
            <tr>
              <td>Fannie&apos;s 50%</td>
              <td>Unit-buyer mortgage eligibility</td>
              <td>Not your draw</td>
            </tr>
          </tbody>
        </table>
      </div>
      <figure className="insights-figure">
        <svg
          viewBox="0 0 640 240"
          role="img"
          aria-labelledby="clocks-title clocks-desc"
          width={640}
          height={240}
        >
          <title id="clocks-title">Two sell-out clocks on an illustrative 28-unit stack</title>
          <desc id="clocks-desc">
            Illustrative $14.4M sell-out, 60% line. Clock 1 hits $8.64M at month 8. Clock 2 lands at
            month 14.
          </desc>
          <rect width="640" height="240" fill="rgba(13,12,32,0.35)" />
          <text x="24" y="28" fill="#e8e8ea" fontSize="14" fontFamily="Inter, system-ui, sans-serif">
            Two clocks on a $14.4M sell-out (illustrative)
          </text>
          <text x="24" y="72" fill="#b8b8bc" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            Clock 1
          </text>
          <rect x="96" y="56" width="228" height="22" fill="#2d68ff" />
          <text x="336" y="72" fill="#fff" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            Draw, month 8
          </text>
          <text x="24" y="118" fill="#b8b8bc" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            Clock 2
          </text>
          <rect x="96" y="102" width="400" height="22" fill="#2d68ff" />
          <text x="508" y="118" fill="#fff" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            Last unit, month 14
          </text>
          <line x1="324" y1="48" x2="324" y2="150" stroke="#ee7c2c" strokeDasharray="4 4" />
          <text x="24" y="190" fill="#b8b8bc" fontSize="11" fontFamily="Inter, system-ui, sans-serif">
            Leftover after the draw = sell-out × (1 − lender percent).
          </text>
        </svg>
        <figcaption>
          Illustrative $14.4M, 60% line. Draw at month 8 ($8.64M). Last unit at month 14.
        </figcaption>
      </figure>
      <h2>Can you use a published units-per-month rate from another building?</h2>
      <p>
        Not as a rule for yours. Comps in your submarket are what a lender will read. A rate copied
        from a different project is a guess. Examiners want that specific project underwritten, with
        bona fide deposits, not a generic sticker. If someone quotes &ldquo;two units a
        month,&rdquo; ask which building, which prices, and whether those were qualifying contracts.
        Ten names can be six after the filter. See{' '}
        <a href="/insights/what-counts-qualifying-presale-construction-loan">
          what counts as a qualifying presale
        </a>
        . Unit count can look fine while the revenue line is still short. Use extra months as the
        scoreboard. See{' '}
        <a href="/insights/construction-loan-extra-month">how much an extra month costs</a>.
      </p>
      <h2>What happens if you hit the draw and leftover units stall?</h2>
      <p>
        The first clock stopping is not the loan coming off. Leftover after the draw is (1 − lender
        percent) × sell-out. On an illustrative $14.4M sell-out with a 60% line, $5.76M is still
        open. If leftovers sit, months keep running. Keep open units live on the site. Call people
        who already looked at those leftovers. A walk-away in the qualifying count is a hole in the
        first clock. See{' '}
        <a href="/insights/keep-pre-construction-buyers-from-backing-out">
          how to keep buyers from backing out during the build
        </a>
        . For leftover views, see{' '}
        <a href="/insights/sell-last-units-pre-construction-condo">
          how you sell the last units in a pre-construction condo
        </a>
        .
      </p>
      <h2>What actually moves the clock before a sales office exists?</h2>
      <p>
        Buyers research alone. If they cannot click a unit, see whether it is still open, and see
        the price tonight, they wait. A PDF is stale the minute a unit sells. An{' '}
        <a href="/insights/interactive-floor-plan-vs-pdf">interactive floor plan versus a PDF</a>{' '}
        is live inventory. Renderings still sell the look. They do not tell you which unit is open.
        Same-night follow-up and a sales team that already knows which unit take months off. See{' '}
        <a href="/insights/follow-up-pre-construction-buyers">what follow-up should include</a>, and{' '}
        <a href="/insights/what-sales-team-should-know-before-calling">
          what the sales team should know before they call
        </a>
        . If either clock is slipping, run the calculator on your numbers.
      </p>
    </InsightsArticle>
  )
}
