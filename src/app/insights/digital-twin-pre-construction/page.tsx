import type { Metadata } from 'next'
import InsightsArticle from '@/components/InsightsArticle'
import { getInsight } from '@/lib/insights'
import { SITE } from '@/lib/site'

const article = getInsight('digital-twin-pre-construction')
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
        On a boutique residential pre-construction project, people say digital twin for two jobs that
        do not share a buyer. One is a model for the people building the thing. One is the live
        building on the project website, on a phone, before a brick is laid. If you mix them, you
        can spend on a construction model and still have nothing a buyer can pick tonight. This page
        is the sales job.
      </p>
      <h2>Is a sales digital twin the same as a BIM model for the construction team?</h2>
      <p>
        On a construction site, digital twin usually means a BIM model for the people building the
        thing. That model tracks the physical building as it goes up. It is for architects, GCs, and
        the people who have to hit a drawing. A buyer at 11pm cannot use it. They cannot pick a unit
        in it. They cannot see if 4B is still open.
      </p>
      <p>
        Engineering papers use the same two words for a virtual representation of a physical system,
        synced to how that system behaves. That is the construction and operations job. It is not a
        sales floor. In sales, those words mean the live building on the project website. Every
        floor. Every unit. Live price. Live availability. On a phone. No app. That is the sales
        digital twin.
      </p>
      <p>
        If you buy the construction model and skip the sales job, you still have nothing a buyer can
        commit to before the building exists. Construction tools stay on the job. Sales has to
        answer which unit is open, at what price, tonight. The table is the split.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>What it usually is</th>
              <th>What a buyer can do with it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>BIM / construction twin</td>
              <td>A model for the build team</td>
              <td>Nothing at 11pm on their phone</td>
            </tr>
            <tr>
              <td>Rendering</td>
              <td>A still of the look</td>
              <td>See the vibe, not pick a unit</td>
            </tr>
            <tr>
              <td>Finished-space scan</td>
              <td>A scan of a finished space</td>
              <td>Walk something that already exists</td>
            </tr>
            <tr>
              <td>Sales digital twin</td>
              <td>The live building on the project site</td>
              <td>Click a unit, see the price, see if it is still open</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Is a digital twin the same as a 3D rendering?</h2>
      <p>
        A rendering is a still of the look. The lobby, the view, the kitchen. It sells a building
        that does not exist yet. A buyer who cannot see that will not pick a unit. That job does not
        go away.
      </p>
      <p>
        A still cannot tell anyone which unit is open, what it costs today, or whether the person
        who stared at 4B is ready for a call. A rendering pack plus a request button is still
        pictures. The sales team gets a name. They still have to ask what the buyer wanted.
      </p>
      <p>
        A sales digital twin has to answer which unit, at what price, and whether it is still open.
        Renderings sit next to that. They do not replace it. See{' '}
        <a href="/insights/boutique-website-besides-renderings">
          what a boutique developer website needs besides renderings
        </a>{' '}
        for the rest of that checklist. Pictures without a live unit leave the sales team guessing.
      </p>
      <h2>Is a digital twin the same as a 3D scan of a finished building?</h2>
      <p>
        A scan is of a space that already exists. Walkthroughs of a finished lobby are useful after
        the building is up. Pre-construction sales cannot wait for that. The units are not built
        yet.
      </p>
      <p>
        If the only twin on the site is a scan of a comparable finished building, the buyer is
        walking someone else&apos;s project. They still cannot click 4B in yours at today&apos;s
        price. That is a tour, not inventory.
      </p>
      <p>
        Pre-construction needs units that do not exist yet, wired to live price and live
        availability. A scan cannot do that. A sales twin can, because it is the live stack, not a
        recording of a room. A finished-space scan also cannot take a reservation on a unit that is
        not built yet. The sales team still has to explain which stack is yours. If they have to
        wait until the building exists to walk a unit, the first clock has not started.
      </p>
      <h2>Is a digital twin the same as a virtual showroom?</h2>
      <p>
        A <a href="/insights/virtual-showroom-pre-construction">virtual showroom</a> is the sales
        gallery on the website. The page a buyer lands on. The digital twin is the live building
        inside it. The clickable floor inside that twin is an{' '}
        <a href="/insights/interactive-floor-plan-vs-pdf">interactive floor plan</a>, not a PDF they
        wait on.
      </p>
      <p>
        You can have a beautiful site and still have no twin: stills, a PDF, a request-this-floor
        plan button. You can also have a twin and bury it three clicks down so nobody finds a unit.
        The words get used as synonyms. They are not.
      </p>
      <p>
        For a boutique residential pre-construction project, the test is simple. Can a buyer open
        the project on their phone, walk a floor that is not built yet, and leave having picked a
        specific unit at a specific price? If yes, you have a sales twin. If they still have to wait
        until Monday for someone to tell them what is available, you have pictures.
      </p>
      <h2>What can a buyer actually do on a sales digital twin tonight?</h2>
      <p>
        Tonight means the phone they already have. No app. No sales office appointment. They open
        the project, walk a floor, click a unit, see if it is still open, see the price. If they
        want it, they leave a trail. Follow-up can go out the same night with that unit. See{' '}
        <a href="/insights/follow-up-pre-construction-buyers">what follow-up should include</a>. The
        sales team already knows which one before they call.
      </p>
      <p>
        If they cannot do that, they wait. Waiting is extra months before qualifying contracts can
        land. Those months sit on the loan before the first clock starts. See{' '}
        <a href="/insights/construction-loan-presale-requirement">
          how many units you need to pre-sell
        </a>{' '}
        for the dollar line that clock is aiming at. Do not size the months from a sticker on this
        page. Size them from your loan on{' '}
        <a href="/insights/construction-loan-extra-month">
          how much an extra month of a construction loan costs
        </a>
        .
      </p>
      <p>
        A live buyer-site glimpse of a twin in a real project:{' '}
        <a href="https://demo.wowdesign.io">demo.wowdesign.io</a>. The scoreboard is still whether
        someone can pick a unit tonight. A construction model on a laptop in the trailer does not
        count.
      </p>
      <h2>What happens if the construction model exists and buyers still cannot pick a unit?</h2>
      <p>
        If the construction model exists and buyers still cannot pick a unit, the first sell-out
        clock has not started. Qualifying contracts need a buyer who can commit to a unit. A BIM
        file is not that. A form fill on a pretty picture is not that.
      </p>
      <p>
        Selling out is two clocks: qualifying revenue so the lender funds, then the last unit. This
        page is not those clocks. It is whether they can start. Extra months are the scoreboard. See{' '}
        <a href="/insights/how-long-sell-out-20-40-unit-condo">
          how long a 20–40 unit sell-out takes
        </a>{' '}
        for the clocks this twin is supposed to start, and{' '}
        <a href="/insights/sell-pre-construction-condos-faster">
          how to sell pre-construction condos faster
        </a>{' '}
        for the three-part sequence a live unit sits under.
      </p>
      <p>
        A construction model does not sell a unit. A still does not sell a unit. A sales twin is
        the live building a buyer can pick tonight.
      </p>
    </InsightsArticle>
  )
}
