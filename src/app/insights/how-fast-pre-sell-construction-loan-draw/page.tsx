import type { Metadata } from 'next'
import InsightsArticle from '@/components/InsightsArticle'
import { getInsight } from '@/lib/insights'
import { SITE } from '@/lib/site'

const article = getInsight('how-fast-pre-sell-construction-loan-draw')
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
        The speed that matters is not a units-per-month sticker copied from another building. It is
        how fast qualifying contracts, at the prices in your stack, reach the share of project
        revenue your construction lender wrote on the term sheet. US lenders commonly want 50–70% of
        revenue under those contracts before they fund. That range is a market pattern, not a
        statute. Your sheet is the number that counts. See{' '}
        <a href="/insights/construction-loan-presale-requirement">
          how many units you need to pre-sell
        </a>{' '}
        for the percent. See{' '}
        <a href="/insights/what-counts-qualifying-presale-construction-loan">
          what counts as a qualifying presale
        </a>{' '}
        for the filter.
      </p>
      <h2>What pace does the construction lender actually watch?</h2>
      <p>
        The lender is watching dollars from contracts they will take, not a round unit count. Soft
        holds, letters of intent, and related-party deals usually drop out of that math. Ten names
        on a list can be six after the filter. Ask the lender in writing what they will take before
        you brief the sales team that you are on pace. For why they wait on that line, see{' '}
        <a href="/insights/why-construction-lenders-care-about-presales">
          why construction lenders care about presales
        </a>
        .
      </p>
      <p>
        A published absorption rate from a different city is a guess. Comps in your submarket are
        evidence for the lender. A number copied from a different project is not your pace. Pace is
        remaining qualifying dollars divided by the months you still have before you miss the
        window on the sheet.
      </p>
      <h2>How do you convert the presale percent into a monthly pace?</h2>
      <p>
        Start with dollars, not unit count. Take the percent on your term sheet. Multiply by project
        sell-out revenue. That is the qualifying-contract line. Subtract what you already have in
        contracts they will count. Then divide what is left by the months still on the window. The
        result is the monthly pace the lender is actually watching.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Step</th>
              <th>What you do</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. Percent</td>
              <td>Take the lender percent from the term sheet. Often 50–70% of revenue.</td>
            </tr>
            <tr>
              <td>2. Dollar line</td>
              <td>Multiply by project sell-out revenue.</td>
            </tr>
            <tr>
              <td>3. Filter</td>
              <td>Keep only contracts they will count. Binding, deposit, unrelated buyer.</td>
            </tr>
            <tr>
              <td>4. Monthly pace</td>
              <td>Divide remaining qualifying dollars by months left on the window.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        If penthouses and studios are different prices, that is not half the units. A 30-unit
        building can look halfway sold on a unit count and still miss the revenue line, or the
        other way around. Map the stack to dollars first.
      </p>
      <h2>What does an illustrative pace look like in dollars?</h2>
      <p>
        Worked example with illustrative numbers. A $12M sell-out with a 50% line is $6M in
        contracts they will count. If six months remain on the sheet, you need about $1M a month in
        qualifying contracts. Method: (presale percent × project revenue − qualifying revenue
        already in) ÷ months left. If you already have $2.4M in qualifying contracts, the remaining
        line is $3.6M. Six months left is $600k a month, not $1M.
      </p>
      <p>
        That $1M (or $600k) is not a unit count. At $520k mid-floor prices, $1M a month is about two
        qualifying contracts. At $400k studios, it is closer to three. Brief the sales team from
        the dollar pace, not from “we need half the stack.” If cheaper units move first, unit count
        can look fine while the revenue pace is still short. Recheck the filter every week so soft
        holds do not pad the brief.
      </p>
      <h2>What happens when the monthly pace slips?</h2>
      <p>
        Until the line is hit you keep paying interest and marketing with no construction draw.
        Each extra month on a typical boutique loan is about $67k–$100k of interest. See{' '}
        <a href="/insights/construction-loan-extra-month">how much an extra month costs</a> for the
        method. Do not size the month from a units-per-month rate you copied. Size it from your
        loan, then from how many months the pace still has to run.
      </p>
      <p>
        If buyers cannot pick a specific unit from their phone tonight, they wait. Waiting is how
        that monthly pace slips. A PDF will not fix the pace. An{' '}
        <a href="/insights/interactive-floor-plan-vs-pdf">interactive floor plan versus a PDF</a>{' '}
        will. A slipped month is not a free retry on the sheet. The sequence that takes months off
        lives on{' '}
        <a href="/insights/sell-pre-construction-condos-faster">
          how to sell pre-construction condos faster
        </a>
        .
      </p>
      <h2>Is the draw pace the same as selling out?</h2>
      <p>
        No. Hitting the draw early and then sitting with leftover units is still extra months. That
        is the second clock. See{' '}
        <a href="/insights/how-long-sell-out-20-40-unit-condo">
          how long a 20–40 unit sell-out takes
        </a>
        . The monthly pace on this page is only the first clock: qualifying revenue fast enough
        that the lender funds. After that, the last unit still has to close, and leftover revenue
        still sits on the loan.
      </p>
      <p>
        If a buyer reserved in month one and walks in month four, that hole hits both clocks. See{' '}
        <a href="/insights/keep-pre-construction-buyers-from-backing-out">
          how to keep buyers from backing out during the build
        </a>
        . Run the calculator on your loan if you want the month in your numbers, not the range.
      </p>
    </InsightsArticle>
  )
}
