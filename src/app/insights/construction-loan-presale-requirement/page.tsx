import type { Metadata } from 'next'
import InsightsArticle from '@/components/InsightsArticle'
import { getInsight } from '@/lib/insights'
import { SITE } from '@/lib/site'

const article = getInsight('construction-loan-presale-requirement')
const url = `${SITE}/insights/${article.slug}`
const seoTitle = 'Construction lenders want 50–70% of project revenue'
const seoDescription =
  'US construction lenders commonly want 50–70% of project revenue under qualifying contracts before they fund. Count dollars, not a unit count. Your term sheet is the line.'

export const metadata: Metadata = {
  title: seoTitle,
  description: seoDescription,
  alternates: { canonical: url },
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    url,
    type: 'article',
  },
  twitter: {
    title: seoTitle,
    description: seoDescription,
  },
}

export default function Page() {
  return (
    <InsightsArticle article={article}>
      <p>
        The number on the term sheet is a dollar line. Ask the lender in writing before you brief
        the sales team that you are at 50%. Get three things: the percent of project revenue they
        want, which contracts they will take, and which buyers they exclude. Your sheet is the test
        that funds the build. A pattern copied from another building is a guess.
      </p>
      <h2>Is the construction-lender line the same as Fannie Mae&apos;s 50%?</h2>
      <p>
        Construction lenders are deciding whether to fund the build. They commonly want 50–70% of
        project revenue under qualifying contracts. That range is a market pattern, not a statute.
        Your term sheet is the number that counts.
      </p>
      <p>
        Fannie Mae&apos;s 50% test is whether unit-buyers can get those mortgages: share of units
        conveyed or under contract to principal-residence or second-home purchasers, with the phase
        substantially complete. Investor contracts do not fill that 50%. Mixing the two clocks is
        how you &quot;hit 50%&quot; and still miss the construction draw. FHA condo project approval
        is a third clock. Keep them separate.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Clock</th>
              <th>Who uses it</th>
              <th>What it usually measures</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Construction-loan presale</td>
              <td>The bank funding the build</td>
              <td>Often 50–70% of project revenue under qualifying contracts</td>
            </tr>
            <tr>
              <td>Fannie 50% conveyed / under contract</td>
              <td>Unit-buyer mortgage eligibility</td>
              <td>
                Share of units to principal-residence or second-home purchasers. Not your
                construction draw.
              </td>
            </tr>
            <tr>
              <td>FHA condo project approval</td>
              <td>Unit-buyer FHA mortgages</td>
              <td>A separate occupancy / presale clock. Not the construction draw.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Why count dollars instead of units?</h2>
      <p>
        Count dollars under contract when you are talking to the construction lender. A penthouse
        and a studio are not the same revenue. Fannie&apos;s test is a unit share. A 28-unit
        building can look halfway sold on unit count and still miss the revenue line. Cheap units
        moving first can make the stack look sold while the dollar line is still open. Florida
        sheets still vary around 50–70% of revenue. None of that makes &quot;half the units&quot;
        the test. Map units at their prices to the dollar line. Ask whether soft holds are in or
        out.
      </p>
      <h2>What contracts actually fill the line?</h2>
      <p>
        The percent only helps if the contracts actually count. See{' '}
        <a href="/insights/what-counts-qualifying-presale-construction-loan">
          what counts as a qualifying presale
        </a>{' '}
        for the filter: a binding purchase contract, a deposit the lender will recognize, and a
        buyer they will count. A reservation, a letter of intent, or a hold with no deposit is
        usually not a presale on the term sheet. Ask the lender in writing what they will take.
      </p>
      <p>
        They also filter who is on the other side. Related-party sales, insider units, and one buyer
        taking a bulk of the stack are often excluded or haircut. Ten contracts on paper can be six
        after that filter. Soft holds do not close the gap. Buyers who can pick a live unit tonight
        leave a trail the sales team can use. That trail starts with an{' '}
        <a href="/insights/interactive-floor-plan-vs-pdf">interactive floor plan versus a PDF</a>,
        not a static package.
      </p>
      <h2>How do you convert the percent into a unit map?</h2>
      <p>
        Convert the percent to dollars first, then to units, and only from contracts the lender will
        count. On a $14.4M sell-out with a 60% line, that is $8.64M, not 17 of 28 units. Fourteen
        studios at $400k can be half the stack and only 39% of revenue. Four penthouses plus eight
        mid-floor units can be 43% of units and 54% of revenue and still miss. The gap is leftover
        dollars mapped onto open units. Full arithmetic is in the worked example below. Once you
        have the dollar line, see{' '}
        <a href="/insights/how-fast-pre-sell-construction-loan-draw">
          how fast you need to pre-sell to hit the construction draw
        </a>
        .
      </p>
      <h2>What if you miss the construction-lender line?</h2>
      <p>
        Until the construction lender funds, you keep paying interest and marketing with no draw.
        That is the first clock. After completion, unsold units keep the loan and the burn running.
        That is the second. See{' '}
        <a href="/insights/how-long-sell-out-20-40-unit-condo">
          how long a 20–40 unit sell-out takes
        </a>
        . Qualifying contracts prove demand so the lender is not financing unsold inventory. See{' '}
        <a href="/insights/why-construction-lenders-care-about-presales">
          why construction lenders care about presales
        </a>
        .
      </p>
      <p>
        Do not brief the sales team from a unit count. Brief them from contracts the lender will
        take, at the prices in your stack, against the percent on the sheet. If the line is still
        open, the months in front of the draw are already on the loan. If you want those months in
        dollars, see{' '}
        <a href="/insights/construction-loan-extra-month">how much an extra month costs</a>. Size
        them on your numbers, not a units-per-month sticker from another building.
      </p>
    </InsightsArticle>
  )
}