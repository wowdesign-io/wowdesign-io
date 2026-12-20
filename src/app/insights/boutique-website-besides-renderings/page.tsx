import type { Metadata } from 'next'
import InsightsArticle from '@/components/InsightsArticle'
import { getInsight } from '@/lib/insights'
import { SITE } from '@/lib/site'

const article = getInsight('boutique-website-besides-renderings')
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
        Renderings still belong on a boutique residential pre-construction site. They sell the look
        of a building that does not exist yet. The lobby, the view, the kitchen. A buyer who cannot
        see that will not pick a unit. That job does not go away. The rest of the site still has to
        do a job the pictures cannot: let someone pick a live unit tonight, and leave a trail the
        sales team can use. This page is that checklist, not a rendering gallery.
      </p>
      <h2>Why are renderings not enough on a boutique pre-construction website?</h2>
      <p>
        A still sells the look. It cannot tell anyone which unit is open, what it costs today, or
        whether the person who stared at 4B is ready for a call. A rendering pack plus a request
        button is still pictures. The sales team gets a name and a phone number. They still have to
        ask what the buyer wanted.
      </p>
      <p>
        That is the gap on a boutique residential project. You do not have a giant sales floor and a
        dedicated person for every lead. If the site cannot answer which unit, the first call is a
        cold call with a nicer title. Weekend interest turns into a leftover before anyone dials.
      </p>
      <p>
        The website has a second job. Let a buyer walk the building on their phone, pick a specific
        unit at a live price, and leave a trail. Follow-up then goes out the same night with that
        unit. See{' '}
        <a href="/insights/follow-up-pre-construction-buyers">what follow-up should include</a>.
        Your sales team only calls people who already picked something. If any of that is missing,
        the renderings did their job and the site did not.
      </p>
      <h2>What does live inventory have to answer that a still cannot?</h2>
      <p>
        A still of the look cannot answer which unit, at what price, and whether it is still open.
        That is live inventory on the project website. The same inventory the sales team uses. If
        the still and the inventory disagree, the buyer is shopping a fantasy and the sales team is
        selling a different building.
      </p>
      <p>
        A PDF floor plan is a file. An{' '}
        <a href="/insights/interactive-floor-plan-vs-pdf">interactive floor plan versus a PDF</a>{' '}
        lets them click a unit tonight. A{' '}
        <a href="/insights/virtual-showroom-pre-construction">virtual showroom</a> is the gallery
        they land on. A{' '}
        <a href="/insights/digital-twin-pre-construction">digital twin</a> is the live building
        inside it. None of those replace the renderings. They are what the renderings sit next to.
      </p>
      <p>
        If the site is only pictures, the buyer waits until Monday. The sales team also waits. They
        call a list of people who liked the project and guess which unit. That is not a briefing.
        The table is the split. Pictures sell the look. The rest of the site has to do the job the
        pictures cannot.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Rendering pack</th>
              <th>What the site still needs</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>What the buyer gets</td>
              <td>The look</td>
              <td>A unit they can pick tonight</td>
            </tr>
            <tr>
              <td>Availability and price</td>
              <td>Not in the still</td>
              <td>Live, from the same inventory the sales team uses</td>
            </tr>
            <tr>
              <td>What the sales team sees</td>
              <td>A form, maybe</td>
              <td>Which unit, how far they went, whether they are ready</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Can a buyer pick a specific unit tonight, or are they waiting on a PDF?</h2>
      <p>
        The test is one question. Can someone open the project on their phone tonight, click a
        specific unit, see if it is still open, and see the price? If they have to wait for a PDF,
        or for someone to email a packet on Monday, they wait. Some of them do not come back.
      </p>
      <p>
        Renderings belong next to that floor, not instead of it. Pictures sell the look. The floor
        has to answer which unit, at what price, and whether it is still open. If the only thing on
        the site is stills, a buyer cannot sign what they cannot pick. A request button under a
        pretty image is not a unit pick.
      </p>
      <p>
        This is also how you start the first sell-out clock. Qualifying contracts need a buyer who
        can commit to a unit. A form fill on a pretty picture is not that. See{' '}
        <a href="/insights/sell-pre-construction-condos-faster">
          how to sell pre-construction condos faster
        </a>{' '}
        for the three-part sequence this checklist sits under. If they cannot pick a live unit, the
        first clock has not started.
      </p>
      <h2>What should the sales team see besides a name and a phone number?</h2>
      <p>
        A form fill is a contact. The briefing is which unit they looked at, whether it is still
        open and at what price, how far they went, and whether they came back. Calling without that
        is a cold call. The first minute becomes &ldquo;so what were you looking at?&rdquo; instead
        of the unit they already picked.
      </p>
      <p>
        That trail starts on the site. It does not start in a PDF package emailed on Monday. Put the
        unit in the tools the sales team already opens. If they have to hunt for it, they will skip
        it and call the next name. See{' '}
        <a href="/insights/what-sales-team-should-know-before-calling">
          what the sales team should know before they call
        </a>
        .
      </p>
      <p>
        On a boutique residential project you do not get two hours of research per lead. The site
        has to do that work before anyone dials. A name that came from a rendering gallery is a
        name. A name that came from 4B at today&apos;s price is a briefing.
      </p>
      <h2>How do extra months show up if the site is only pictures?</h2>
      <p>
        Selling out is two clocks: qualifying revenue so the lender funds, then the last unit. This
        page is not those clocks. It is whether they can start. If a buyer cannot pick a unit until
        a sales office opens, the months until that office exists sit on the loan before clock 1
        moves. If the site is only pictures, those months are already running. See{' '}
        <a href="/insights/how-long-sell-out-20-40-unit-condo">
          how long a 20–40 unit sell-out takes
        </a>{' '}
        for the two clocks this checklist is supposed to start.
      </p>
      <p>
        Do not size the month from a sticker on this page. Size it from your loan on{' '}
        <a href="/insights/construction-loan-extra-month">
          how much an extra month of a construction loan costs
        </a>
        , then run the calculator. See{' '}
        <a href="/insights/construction-loan-presale-requirement">
          how many units you need to pre-sell
        </a>{' '}
        for the dollar line the first clock is aiming at. Extra months are the scoreboard. More
        renderings are not.
      </p>
      <p>
        Pictures without a live unit leave the sales team guessing. The closer is the checklist, not
        another still. Live units, live price, a way to pick one tonight, and a path into the tools
        the sales team already uses. That is what a boutique developer website needs besides
        renderings.
      </p>
    </InsightsArticle>
  )
}
