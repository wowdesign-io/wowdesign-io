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
        your timeline. Price versus nearby inventory is the first mover. If three buildings in the
        same zip are selling similar two-beds cheaper, your 28 units do not move on a national
        average. Location is the second.
      </p>
      <p>
        The third mover is whether a buyer can commit before anyone is in a sales office: live
        unit, live price, live availability, from their phone. If they have to wait for Monday,
        they wait. That wait is months. Boutique projects feel each slipped month harder because
        there are fewer units to make up a miss. One extra quarter is money out before a brick is
        laid, and again after completion until the last closing. Do not brief the sales team from a
        sticker you saw on a webinar. Brief them from your two clocks.
      </p>
      <h2>What are the two clocks you actually time?</h2>
      <p>
        Selling out is not one date. The first clock is the construction lender. US lenders
        commonly want 50–70% of project revenue under qualifying contracts before they fund. Count
        dollars they will take, not a round unit count, and not a reservation without a deposit.
        Until that line is hit you keep paying interest and marketing with no draw. Your term sheet
        is the number that counts. See{' '}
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
        The second clock is the last unit. After the building is finished, buyers still pay only
        the staged deposit until closing. The remaining 80–85% arrives when they finalize. Until
        the last unit is gone, the loan and the ads keep running. Hitting the draw early and then
        sitting with leftover units is still extra months. See{' '}
        <a href="/insights/sell-last-units-pre-construction-condo">how you sell those last units</a>{' '}
        once the first wave is gone.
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
              <td>The lender funds. The build can start.</td>
            </tr>
            <tr>
              <td>The last unit</td>
              <td>Every unit closed</td>
              <td>The construction loan comes off. Extra months stop.</td>
            </tr>
            <tr>
              <td>Fannie&apos;s 50%</td>
              <td>Conveyed or under contract for unit-buyer mortgages</td>
              <td>Not your construction draw. Not sell-out.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Fannie Mae&apos;s 50% conveyed or under-contract test is whether unit-buyers can get those
        mortgages: at least 50% of units conveyed or under contract to principal-residence or
        second-home purchasers. That clock usually sits after construction. Keep the three tests
        separate.
      </p>
      <figure className="insights-figure">
        <svg
          viewBox="0 0 640 280"
          role="img"
          aria-labelledby="clocks-title clocks-desc"
          width={640}
          height={280}
        >
          <title id="clocks-title">Two sell-out clocks on an illustrative 28-unit stack</title>
          <desc id="clocks-desc">
            On an illustrative $14.4 million sell-out with a 60 percent lender line, clock one
            reaches $8.64 million in qualifying contracts at month 8. Clock two, the last unit,
            lands at month 14. The six months after the draw are still extra months on the loan.
          </desc>
          <rect width="640" height="280" fill="rgba(13,12,32,0.35)" />
          <text x="24" y="28" fill="#e8e8ea" fontSize="14" fontFamily="Inter, system-ui, sans-serif">
            Two clocks on a $14.4M sell-out (illustrative)
          </text>
          <text x="24" y="72" fill="#b8b8bc" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            Clock 1
          </text>
          <rect x="96" y="56" width="228" height="22" fill="#2d68ff" />
          <text x="336" y="72" fill="#fff" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            Draw at month 8. $8.64M in.
          </text>
          <text x="24" y="118" fill="#b8b8bc" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            Clock 2
          </text>
          <rect x="96" y="102" width="400" height="22" fill="#2d68ff" />
          <text x="508" y="118" fill="#fff" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            Last unit, month 14
          </text>
          <line x1="324" y1="48" x2="324" y2="168" stroke="#ee7c2c" strokeDasharray="4 4" />
          <text x="334" y="162" fill="#ee7c2c" fontSize="11" fontFamily="Inter, system-ui, sans-serif">
            Draw is not sell-out. Six leftover months still burn.
          </text>
          <text x="24" y="214" fill="#b8b8bc" fontSize="11" fontFamily="Inter, system-ui, sans-serif">
            Method: leftover after the draw = sell-out revenue × (1 − lender percent).
          </text>
          <text x="24" y="236" fill="#b8b8bc" fontSize="11" fontFamily="Inter, system-ui, sans-serif">
            Here 40% of $14.4M = $5.76M still open after they fund. Your sheet is the percent.
          </text>
        </svg>
        <figcaption>
          Illustrative $14.4M sell-out with a 60% line. Clock 1 hits $8.64M at month 8. Clock 2, the
          last unit, lands at month 14. Method: leftover after the draw = sell-out × (1 − lender
          percent). Those leftover dollars still have a month count.
        </figcaption>
      </figure>
      <h2>Can you use a published units-per-month rate from another building?</h2>
      <p>
        Not as a rule for yours. Comps in your submarket are what a lender will read. A rate copied
        from a different project, a different price band, or a different year is a guess dressed as
        a plan. US bank examiners tell construction lenders to underwrite how fast that specific
        project will sell, not a generic monthly sticker. They also want presales that are bona
        fide, with deposits that are meaningful, and they cap speculative unsold units so the bank
        is not financing a building full of leftovers.
      </p>
      <p>
        If someone quotes &ldquo;two units a month,&rdquo; ask which building, which prices, which
        months, and whether those were qualifying contracts or reservations. Ten names can be six
        after the filter. See{' '}
        <a href="/insights/what-counts-qualifying-presale-construction-loan">
          what counts as a qualifying presale
        </a>
        . A units-per-month average also hides the two clocks: you can look &ldquo;on pace&rdquo; on
        unit count while the revenue line is still short because cheaper units moved first. Use
        extra months as the scoreboard instead. Size that month from your loan. See{' '}
        <a href="/insights/construction-loan-extra-month">how much an extra month costs</a> for the
        interest method.
      </p>
      <h2>What happens if you hit the draw and leftover units stall?</h2>
      <p>
        The first clock stopping is not the loan coming off. Leftover revenue after the draw is
        (1 − lender percent) × project sell-out. On an illustrative $14.4M sell-out with a 60%
        line, you still have $5.76M to close after they fund. Those leftover views and leftover
        prices are the last units. If they sit, extra months keep running. A PDF of floors that
        already closed will not sell the leftovers. Keep what is still open live on the site. The
        sales team should call people who already looked at those leftovers, not a month-one list.
      </p>
      <p>
        A walk-away that was in the qualifying count is a hole in the first clock. A leftover unit
        that never finds a buyer is a hole in the second. Both are months. See{' '}
        <a href="/insights/keep-pre-construction-buyers-from-backing-out">
          how to keep buyers from backing out during the build
        </a>
        . For leftover views after the first wave, see{' '}
        <a href="/insights/sell-last-units-pre-construction-condo">
          how you sell the last units in a pre-construction condo
        </a>
        . Hitting the draw early and then sitting with twelve open homes is still a sell-out that
        is not done.
      </p>
      <h2>What actually moves the clock before a sales office exists?</h2>
      <p>
        Buyers research alone. If they cannot click a unit, see whether it is still open, and see
        the price tonight, they wait for a callback. A PDF floor plan is stale the minute a unit
        sells. An interactive floor plan is live inventory the buyer can use at 11pm. That
        comparison is the job of an{' '}
        <a href="/insights/interactive-floor-plan-vs-pdf">interactive floor plan versus a PDF</a>,
        not another rendering drop. Renderings still sell the look. They do not tell you which unit
        is open, at what price, or who is ready.
      </p>
      <p>
        Same-night follow-up and a sales team that already knows which unit take months off the
        first clock, and hold buyers through the build so the second clock does not reopen. See{' '}
        <a href="/insights/follow-up-pre-construction-buyers">what follow-up should include</a>, and{' '}
        <a href="/insights/what-sales-team-should-know-before-calling">
          what the sales team should know before they call
        </a>
        . The scoreboard is still extra months on your loan, not a sticker from another building.
        If either clock is slipping, run the calculator on your numbers.
      </p>
    </InsightsArticle>
  )
}
