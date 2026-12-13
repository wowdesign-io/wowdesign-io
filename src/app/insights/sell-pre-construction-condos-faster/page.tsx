import type { Metadata } from 'next'
import InsightsArticle from '@/components/InsightsArticle'
import { getInsight } from '@/lib/insights'
import { SITE } from '@/lib/site'

const article = getInsight('sell-pre-construction-condos-faster')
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
        Faster sell-out on a boutique residential pre-construction project is a sequence, not a
        bigger rendering pack. A buyer has to be able to pick a unit before anyone is in a sales
        office. That unit has to come back the same night. The sales team has to already know which
        one before they call. See{' '}
        <a href="/insights/how-long-sell-out-20-40-unit-condo">
          how long a 20–40 unit sell-out takes
        </a>{' '}
        for the two clocks this sequence is supposed to move: the lender&apos;s draw, then the last
        unit. This page is whether those clocks can start.
      </p>
      <h2>What actually shortens sell-out on a boutique pre-construction project?</h2>
      <p>
        Three jobs, in that order. The buyer picks a specific unit from their phone tonight, with
        live price and live availability. Follow-up goes out the same night with that unit, not a
        generic pack on Monday. Then the sales team calls already knowing which unit they looked
        at. If any of those three is missing, they wait. Waiting is extra months on the loan, and
        the first clock cannot move until someone can actually commit.
      </p>
      <p>
        Renderings still sell the look of a building that does not exist yet. They do not tell you
        who is ready, and they do not put dollars under qualifying contracts. The website is the
        gallery they land on. The live building inside it is what they pick from. Follow-up is what
        holds that picture until the call. Skip one and the other two do not close the gap. More
        stills will not start the lender&apos;s dollar line.
      </p>
      <h2>Can a buyer pick a specific unit tonight, or are they waiting on a PDF?</h2>
      <p>
        A PDF floor plan is a file. It cannot tell a buyer whether 4B is still open, what it costs
        tonight, or leave a trail your sales team can use. An{' '}
        <a href="/insights/interactive-floor-plan-vs-pdf">interactive floor plan versus a PDF</a>{' '}
        lets them click a unit, see live availability and price, and show you which one they want.
        That is the difference between a weekend that produces a name and a weekend that produces a
        unit. If they have to wait for Monday, or for someone to email a packet, they wait. Some of
        them do not come back.
      </p>
      <p>
        Renderings belong next to that floor, not instead of it. Pictures sell the look. The floor
        has to answer which unit, at what price, and whether it is still open. The live building on
        the site is that inventory. See{' '}
        <a href="/insights/digital-twin-pre-construction">
          what a digital twin is for pre-construction
        </a>
        , and{' '}
        <a href="/insights/boutique-website-besides-renderings">
          what a boutique developer website needs besides renderings
        </a>
        . If the only thing on the site is stills, the first clock has not started. A buyer cannot
        sign what they cannot pick.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Piece</th>
              <th>What the buyer can do tonight</th>
              <th>If it is missing</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Live unit on the site</td>
              <td>Click one, see price, see if it is open</td>
              <td>They wait for a PDF or Monday</td>
            </tr>
            <tr>
              <td>Same-night follow-up</td>
              <td>Get that unit back in the inbox</td>
              <td>Saturday interest is cold by Monday</td>
            </tr>
            <tr>
              <td>Briefed sales team</td>
              <td>A call about the unit they picked</td>
              <td>A cold call with a nicer title</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>What happens if follow-up waits until Monday?</h2>
      <p>
        A buyer who picked a unit at 11pm on Saturday is cold by Monday if nothing came back.
        Same-night follow-up is the unit they looked at, live availability, and a way back into it.
        A generic pack of all floors is not that. During the months the building does not exist,
        they need that unit to still be there when they reopen the mail. Follow-up that dies after
        night one is how they go shopping someone else&apos;s stack in month four.
      </p>
      <p>
        See{' '}
        <a href="/insights/follow-up-pre-construction-buyers">what follow-up should include</a>,
        and{' '}
        <a href="/insights/keep-pre-construction-buyers-from-backing-out">
          how to keep buyers from backing out during the build
        </a>
        . A Florida reservation deposit refunds on written request. It is not a qualifying
        contract. Same-night follow-up does not replace a binding contract. It is how you keep the
        picture long enough to get one. If Monday is the first time they hear from you, you are
        calling a colder list than the one that opened a unit on Saturday.
      </p>
      <h2>What should the sales team already know before they call?</h2>
      <p>
        A name and a phone number is a contact. The briefing is which unit they looked at, whether
        it is still open and at what price, how far they went, and whether they came back. Calling
        without that is a cold call with a nicer title. The first minute becomes &ldquo;so what
        were you looking at?&rdquo; instead of the unit they already picked. That minute is how
        weekend interest turns into a leftover.
      </p>
      <p>
        See{' '}
        <a href="/insights/what-sales-team-should-know-before-calling">
          what the sales team should know before they call
        </a>
        . Rank who to dial by return visits and unit-level depth, not who filled the form last. The
        unit trail starts on the site. It does not start in a PDF package. Put the unit in the
        tools the sales team already opens. If they have to hunt for it, they will skip it and call
        the next name. That is how leftovers stall after the first wave. See{' '}
        <a href="/insights/sell-last-units-pre-construction-condo">
          how you sell the last units in a pre-construction condo
        </a>
        .
      </p>
      <h2>How do extra months show up if any of those three is missing?</h2>
      <p>
        Selling out is two clocks: qualifying revenue so the lender funds, then the last unit. This
        page is not those clocks. It is whether they can start. If a buyer cannot pick a unit until
        a sales office opens, the months until that office exists sit on the loan before clock 1
        moves. If follow-up waits until Monday, Saturday unit opens never become contracts. If the
        sales team calls without the unit, the first wave still leaves leftovers. Missing any of
        those three is extra months.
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
    </InsightsArticle>
  )
}
