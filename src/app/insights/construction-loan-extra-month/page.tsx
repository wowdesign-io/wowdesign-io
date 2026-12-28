import type { Metadata } from 'next'
import InsightsArticle from '@/components/InsightsArticle'
import { getInsight } from '@/lib/insights'
import { SITE } from '@/lib/site'

const article = getInsight('construction-loan-extra-month')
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
        An extra month of a construction loan is the interest you keep paying, plus ads and ops,
        until units are gone. Until the lender funds, that month is burn with no draw. After
        completion, leftover units keep the loan on. See{' '}
        <a href="/insights/how-long-sell-out-20-40-unit-condo">
          how long a 20–40 unit sell-out takes
        </a>{' '}
        for the two clocks. The method below sizes that month on your loan.
      </p>
      <h2>How do you calculate monthly construction-loan interest?</h2>
      <p>
        Monthly interest is loan amount × (annual rate ÷ 100) ÷ 12. On a typical boutique $10M–$15M
        construction loan at about 8%, that is about $67k–$100k a month to the bank. A $12M loan at
        8% is $80,000. A $10M loan is about $66,667. A $15M loan is $100,000. Your term sheet is the
        rate that counts.
      </p>
      <p>
        The formula treats the full loan as outstanding so you can size delay. Construction loans
        usually accrue on what has been drawn. Early in the draw, the real bank line is smaller.
        Once most of the loan is out, or you are sitting after completion, this is the number. Use
        it to size a slipped month, not to replace your lender&apos;s draw model. A month waiting
        on the presale line with no draw still accrues on whatever is already outstanding, plus
        the ads and ops that did not pause.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Loan at 8%</th>
              <th>One month</th>
              <th>Three months</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>$10M</td>
              <td>$66,667</td>
              <td>$200,000</td>
            </tr>
            <tr>
              <td>$12M</td>
              <td>$80,000</td>
              <td>$240,000</td>
            </tr>
            <tr>
              <td>$15M</td>
              <td>$100,000</td>
              <td>$300,000</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Why is this not a lender draw-schedule number?</h2>
      <p>
        Draw-schedule tools show interest as you pull during the build. Extra months of delay sit
        after you already know the loan: sell-out slipping, the build running longer than the
        interest reserve, or waiting on the presale line with no draw. Those months cost the same
        formula on a known size. A draw model is for the build. This method is for when the calendar
        slips. If a buyer cannot pick a unit from their phone, they wait. The sequence that takes
        months off lives on{' '}
        <a href="/insights/sell-pre-construction-condos-faster">
          how to sell pre-construction condos faster
        </a>
        . The pace to the draw lives on{' '}
        <a href="/insights/how-fast-pre-sell-construction-loan-draw">
          how fast you need to pre-sell to hit a construction loan draw
        </a>
        .
      </p>
      <h2>Why is interest not the whole extra month?</h2>
      <p>
        Interest is the bank line. Ads, brokers, and ops keep running until units are gone. Leave
        burn at 0 in the calculator if you only want the bank line. Enter what you actually spend
        for the real extra month. A project that &ldquo;only&rdquo; pays $80k to the bank still
        burns marketing every month sell-out slips. The $400k+ figure on a typical boutique timeline
        is interest plus burn across three to six extra months, not interest alone.
      </p>
      <p>
        Burn is the part that stays off the bank statement. The marketing retainer, the broker
        events, and the sales office still invoice every month the last units sit. Leave those
        lines out and the extra month looks cheaper than it is. Put them on the calculator if you
        want the real month, not only the interest line.
      </p>
      <figure className="insights-figure">
        <svg
          viewBox="0 0 640 200"
          role="img"
          aria-labelledby="month-title month-desc"
          width={640}
          height={200}
        >
          <title id="month-title">Interest on an illustrative $12 million loan at 8 percent</title>
          <desc id="month-desc">
            Illustrative $12M loan at 8%: $80k, $240k, and $480k for 1, 3, and 6 months.
          </desc>
          <rect width="640" height="200" fill="rgba(13,12,32,0.35)" />
          <text x="24" y="28" fill="#e8e8ea" fontSize="14" fontFamily="Inter, system-ui, sans-serif">
            Interest on a $12M loan at 8% (illustrative)
          </text>
          <text x="24" y="72" fill="#b8b8bc" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            1 mo
          </text>
          <rect x="88" y="56" width="67" height="22" fill="#2d68ff" />
          <text x="167" y="72" fill="#fff" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            $80k
          </text>
          <text x="24" y="118" fill="#b8b8bc" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            3 mo
          </text>
          <rect x="88" y="102" width="200" height="22" fill="#2d68ff" />
          <text x="300" y="118" fill="#fff" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            $240k
          </text>
          <text x="24" y="164" fill="#b8b8bc" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            6 mo
          </text>
          <rect x="88" y="148" width="400" height="22" fill="#2d68ff" />
          <text x="500" y="164" fill="#fff" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            $480k
          </text>
        </svg>
        <figcaption>
          Illustrative $12M at 8%: $80k / $240k / $480k for 1 / 3 / 6 months. Method: loan × rate ÷
          12 × months.
        </figcaption>
      </figure>
      <h2>What happens when extra months eat the interest reserve?</h2>
      <p>
        US bank examiners treat interest during construction as a budgeted line. The OCC says an
        appropriate interest reserve should cover interest through anticipated completion and sale.
        Delays and market changes deplete that reserve. Then the bank generally wants cash from you
        or the guarantor. Adding more debt to refill it is a red flag on their side. Waiting on{' '}
        <a href="/insights/construction-loan-presale-requirement">
          the lender&apos;s presale line
        </a>{' '}
        with no draw is one way the calendar slips. See{' '}
        <a href="/insights/why-construction-lenders-care-about-presales">
          why construction lenders care about presales
        </a>
        .
      </p>
      <p>
        The reserve is a budget, not a pause button. If sell-out slips past the date on the sheet,
        the bank still wants that interest covered. Cash from you or the guarantor fills the hole.
        Ads and the people who answer the phone do not pause while that conversation happens.
        Examiners ask whether a reserve extension has a realistic completion date. A hopeful extra
        month on the calendar is not that date.
      </p>
      <h2>What does faster sell-out keep on both clocks?</h2>
      <p>
        Hit the presale line faster and the build starts sooner. After completion, leftover units
        keep the loan running. Faster sell-out hits both clocks. For leftovers, see{' '}
        <a href="/insights/sell-last-units-pre-construction-condo">
          how you sell the last units in a pre-construction condo
        </a>
        . A cancellation in month four is another month. See{' '}
        <a href="/insights/keep-pre-construction-buyers-from-backing-out">
          how to keep buyers from backing out during the build
        </a>
        . If a buyer cannot click a live unit, the extra month starts before anyone signs. See{' '}
        <a href="/insights/interactive-floor-plan-vs-pdf">interactive floor plan versus a PDF</a>.
        The extra month is still loan × rate ÷ 12 plus burn, on either clock. Size three to six
        extra months from your loan and run the calculator.
      </p>
    </InsightsArticle>
  )
}
