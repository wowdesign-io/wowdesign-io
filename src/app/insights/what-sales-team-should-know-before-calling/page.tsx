import type { Metadata } from 'next'
import InsightsArticle from '@/components/InsightsArticle'
import { getInsight } from '@/lib/insights'
import { SITE } from '@/lib/site'

const article = getInsight('what-sales-team-should-know-before-calling')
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
        The briefing is four things: which unit they looked at (the actual stack number, not
        &ldquo;a two-bed&rdquo;); whether that unit is still open, and at what price, on the same
        inventory the sales team uses; how far they went (pricing, a floor plan, a gallery, or leave
        after the look); and whether they came back. A return visit is a different call than a
        one-pass browse.
      </p>
      <p>
        If any of that is missing, the first minute is spent asking what they wanted. That is a cold
        call with a nicer title. The buyer already showed their hand on the site. The sales team
        should walk in with that picture, not reconstruct it on the phone. Follow-up the same night
        is how that picture gets built. See{' '}
        <a href="/insights/follow-up-pre-construction-buyers">what follow-up should include</a>.
        What follows is the call, not the email.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Before they pick up</th>
              <th>Guessing on the call</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Which unit</td>
              <td>&ldquo;So what were you looking at?&rdquo;</td>
            </tr>
            <tr>
              <td>Still open, live price</td>
              <td>&ldquo;Let me check and call you back.&rdquo;</td>
            </tr>
            <tr>
              <td>How far they went</td>
              <td>Treat a browser like a buyer</td>
            </tr>
            <tr>
              <td>They came back</td>
              <td>Treat a one-pass like a return</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>A name and a phone number is not the briefing</h2>
      <p>
        A CRM row with a name, a phone, and &ldquo;interested&rdquo; is a contact. It is not a
        briefing. The sales team still has to ask which floor, which view, what they thought it
        cost. Buyers who already picked a unit hang up on that. Buyers who did not pick one were
        never ready. And the call still burned an hour.
      </p>
      <p>
        The split is simple. A contact list is everyone who left a number. A ranked list is people
        who opened a specific unit, saw a live price, and came back. The second list is who the
        sales team should call first. The first list is what you get when the site is pictures and a
        form.
      </p>
      <p>
        Put the unit in the tools they already use, not a separate dashboard they never open. If the
        sales team has to export a spreadsheet to see 4B, they will not. They will call the newest
        name and guess. That is how a boutique residential project spends an extra month asking
        people what they wanted.
      </p>
      <h2>Where does the unit trail come from?</h2>
      <p>
        The trail starts on the project website. A PDF floor plan is a file. An interactive floor
        plan lets the buyer click a unit, see live availability and price, and leave a path the
        sales team can read. That comparison is the job of an{' '}
        <a href="/insights/interactive-floor-plan-vs-pdf">interactive floor plan versus a PDF</a>,
        not another brochure drop.
      </p>
      <p>
        Without that trail, the CRM only has a name. With it, the sales team opens the dialer
        knowing 4B, whether it is still open, and whether they came back twice. Same-night follow-up
        locks the picture before they go cold. The months after are{' '}
        <a href="/insights/keep-pre-construction-buyers-from-backing-out">
          how you keep them from backing out during the build
        </a>
        .
      </p>
      <h2>What should be in the tools before they dial?</h2>
      <p>
        Four fields, in the CRM or inbox they already open every morning. Unit (stack number). Live
        status and price on the same inventory the site shows. Depth of visit (pricing opened, floor
        plan clicked, gallery only). Return visit yes or no. If one of those four is blank, the
        first minute of the call is reconstruction, not selling.
      </p>
      <p>
        Rank the list by return visits and unit-level depth, not by who filled the form last. A
        one-pass browser who left a number is not the same as someone who opened 4B twice and came
        back. Brief the sales team from that order. See{' '}
        <a href="/insights/sell-pre-construction-condos-faster">
          how to sell pre-construction condos faster
        </a>{' '}
        for the full sequence: pick a unit, follow-up the same night, then the call.
      </p>
      <h2>Why those calls cost months</h2>
      <p>
        Cold calls stretch sell-out. Extra months on the loan are interest plus ads and ops. Size
        the month from your loan, not from a units-per-month sticker. See{' '}
        <a href="/insights/construction-loan-extra-month">how much an extra month costs</a> for the
        interest method. The lender&apos;s line is still 50–70% of revenue under qualifying
        contracts. Calls that go nowhere do not fill that line. See{' '}
        <a href="/insights/construction-loan-presale-requirement">
          how many units you need to pre-sell
        </a>
        .
      </p>
      <p>
        After completion, leftover units keep the loan running. That is the second clock. See{' '}
        <a href="/insights/how-long-sell-out-20-40-unit-condo">
          how long a 20–40 unit sell-out takes
        </a>
        . The briefing is the job before the dial. Miss it and the call sounds like a cold pitch.
        The calculator is the method for what an extra month costs on your loan.
      </p>
    </InsightsArticle>
  )
}