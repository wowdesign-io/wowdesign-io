import type { Metadata } from 'next'
import InsightsArticle from '@/components/InsightsArticle'
import { getInsight } from '@/lib/insights'
import { SITE } from '@/lib/site'

const article = getInsight('keep-pre-construction-buyers-from-backing-out')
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
        A reservation in month one is not a closed unit at occupancy. The building is not there.
        Between those two dates the buyer is living with a file, a competing project, and whatever
        they last heard from you. If they cannot open their unit again, same stack number, live
        price, still available, they start shopping the one that will let them. Same-night
        follow-up starts the picture. See{' '}
        <a href="/insights/follow-up-pre-construction-buyers">what follow-up should include</a>.
        The call should already know the unit. See{' '}
        <a href="/insights/what-sales-team-should-know-before-calling">
          what the sales team should know before they call
        </a>
        . What follows is the months after that call.
      </p>
      <h2>Why does a reservation in month one still fall apart during the build?</h2>
      <p>
        A reservation is a hold with money in escrow, not a purchase. In Florida, reservation
        deposits sit with an escrow agent. On written request they are refunded in full, without
        qualification. That is the statute, not a sales-office custom. Until there is a binding
        purchase contract with a deposit the construction lender will recognize, that name is not
        in the qualifying count. See{' '}
        <a href="/insights/what-counts-qualifying-presale-construction-loan">
          what counts as a qualifying presale
        </a>
        .
      </p>
      <p>
        Even after they sign, a Florida residential condo contract is voidable for 15 days after
        the buyer executes it and receives the documents the developer must deliver. Any purported
        waiver of that right has no effect. That is the first window, by statute. The months after
        that window closes are whether they still want a unit they cannot walk. If they cannot
        reopen 4B at today&apos;s price, they will reopen someone else&apos;s.
      </p>
      <h2>Will a PDF from week one hold them until occupancy?</h2>
      <p>
        What they took home in week one is a still. It does not know that 4B went on hold, that the
        price on 5C moved, or that a competing stack opened with a live floor. When they open the
        file in month four they see last quarter&apos;s look, not whether their unit is still
        theirs. A PDF cannot click a unit, show live availability, or leave a trail the sales team
        can use. That is the job of an{' '}
        <a href="/insights/interactive-floor-plan-vs-pdf">interactive floor plan versus a PDF</a>,
        not another rendering drop.
      </p>
      <p>
        The site has to answer the same three questions every time they come back: which unit, at
        what price, is it still open. That is the live building on the project website. See{' '}
        <a href="/insights/digital-twin-pre-construction">what a digital twin is for pre-construction</a>
        . If the only thing they have is the first PDF, they will use someone else&apos;s site to
        check.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Through the build</th>
              <th>What loses them</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Their unit, live price, still open</td>
              <td>A PDF from week one</td>
            </tr>
            <tr>
              <td>Follow-up that did not stop after night one</td>
              <td>Silence until the sales office opens</td>
            </tr>
            <tr>
              <td>Sales team already knows the unit</td>
              <td>&ldquo;So what were you looking at?&rdquo;</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>What does a walk-away do to the construction-loan presale count?</h2>
      <p>
        The lender is watching dollars from contracts they will take, not a round unit count. See{' '}
        <a href="/insights/construction-loan-presale-requirement">
          how many units you need to pre-sell
        </a>{' '}
        for that percent. A walk-away that was in that count is a hole in the dollar line. You
        spend the month again: ads, the sales team&apos;s time, and interest on the loan while that
        unit sits. Two walked contracts can put you back under the line you already briefed as hit.
      </p>
      <p>
        A construction lender will count a presale when the commitment is binding and the deposit
        is money they will recognize. A reservation that refunds on request is not that. If the
        contract terminates under its terms, Florida escrow sends the deposit back to the buyer.
        The qualifying count moves with the money. See{' '}
        <a href="/insights/why-construction-lenders-care-about-presales">
          why construction lenders care about presales
        </a>{' '}
        for leftover exposure on their book once they fund.
      </p>
      <blockquote className="insights-pull-quote">
        A walk-away that was in the qualifying count is a hole in the draw, not a free retry.
      </blockquote>
      <figure className="insights-figure">
        <svg
          viewBox="0 0 640 280"
          role="img"
          aria-labelledby="hole-title hole-desc"
          width={640}
          height={280}
        >
          <title id="hole-title">Qualifying revenue versus the lender line after two walk-aways</title>
          <desc id="hole-desc">
            On an illustrative $12 million sell-out with a 50 percent line at $6 million, twelve
            qualifying contracts at $6.24 million sit above the line. After two $520,000 walk-aways,
            qualifying revenue is $5.20 million, under the line.
          </desc>
          <rect width="640" height="280" fill="rgba(13,12,32,0.35)" />
          <text x="24" y="28" fill="#e8e8ea" fontSize="14" fontFamily="Inter, system-ui, sans-serif">
            Qualifying revenue vs a $6M line (illustrative)
          </text>
          <text x="24" y="72" fill="#b8b8bc" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            Before
          </text>
          <rect x="88" y="56" width="208" height="22" fill="#2d68ff" />
          <text x="308" y="72" fill="#fff" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            $6.24M
          </text>
          <text x="24" y="118" fill="#b8b8bc" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            After
          </text>
          <rect x="88" y="102" width="173" height="22" fill="#2d68ff" />
          <text x="273" y="118" fill="#fff" fontSize="12" fontFamily="Inter, system-ui, sans-serif">
            $5.20M
          </text>
          <line x1="288" y1="48" x2="288" y2="168" stroke="#ee7c2c" strokeDasharray="4 4" />
          <text x="298" y="162" fill="#ee7c2c" fontSize="11" fontFamily="Inter, system-ui, sans-serif">
            $6M line. Two walked contracts at $520k each.
          </text>
          <text x="24" y="214" fill="#b8b8bc" fontSize="11" fontFamily="Inter, system-ui, sans-serif">
            Method: remaining qualifying revenue = prior qualifying sum minus walked contract prices.
          </text>
          <text x="24" y="236" fill="#b8b8bc" fontSize="11" fontFamily="Inter, system-ui, sans-serif">
            Compare that remainder to lender percent × sell-out. Soft holds were never in the sum.
          </text>
        </svg>
        <figcaption>
          Illustrative $12M sell-out with a 50% line at $6M. Twelve qualifying contracts at $6.24M
          sit over the line. Two $520k walk-aways leave $5.20M. Method: remaining qualifying =
          prior qualifying sum minus walked contract prices.
        </figcaption>
      </figure>
      <h2>What has to stay live every month of the build?</h2>
      <p>
        Three things, every month, until occupancy. Their unit stays on the site at live price and
        live availability. Follow-up does not die after night one. The sales team already knows
        which unit, whether it is still open, and whether they came back. If any of those three
        goes dark, you are re-selling a unit you thought you had.
      </p>
      <p>
        Hitting the draw early and then sitting with leftover units is still extra months. That is
        the second clock. See{' '}
        <a href="/insights/how-long-sell-out-20-40-unit-condo">
          how long a 20–40 unit sell-out takes
        </a>
        . A cancellation in month four hits both clocks. For leftover views after the first wave,
        see{' '}
        <a href="/insights/sell-last-units-pre-construction-condo">
          how you sell the last units in a pre-construction condo
        </a>
        . Give them their unit to reopen every month of the build. If a cancellation slips the
        draw, run the calculator on your loan.
      </p>
    </InsightsArticle>
  )
}
