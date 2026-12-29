import { pageMetadata } from '../../lib/seo';
import { SiteFooter, SiteHeader } from '../../components/SiteChrome';
import IntroCallLink from '../../components/IntroCallLink';
import { opsPricing, usd } from '../../lib/ops-pricing';
import './ops.css';

export const metadata = pageMetadata(
  'PatchworkMD Ops: less routine admin for small businesses',
  `Less routine admin work for you, and an easier time keeping track of the books. Start with a ${usd(opsPricing.pilot)} pilot, then ${usd(opsPricing.care)} a month for ongoing care if you want it.`,
  '/ops',
  'patchwork',
);

export default function Ops() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="site-information ops">
        <section className="intro">
          <div>
            <p className="eyebrow">PatchworkMD Ops</p>
            <h1>Less routine admin work for you.</h1>
            <p className="bio">
              Easier to keep track of the books, fewer loose ends, and more time
              for the work you actually want to do. I’m Austin. I run
              PatchworkMD, and I set up practical help for the repetitive parts
              of running a small business.
            </p>
          </div>
        </section>
        <section>
          <h2>What I take off your plate</h2>
          <p>
            Tell me what keeps getting pushed to the bottom of your list. I’ll
            build something simple around how you already work, and handle the
            parts that keep coming back every week.
          </p>
          <ul>
            <li>
              <strong>Invoices and receipts.</strong> Sending them out,
              collecting the missing ones, and keeping the paper trail straight
              for tax time.
            </li>
            <li>
              <strong>The books.</strong> Sorting expenses, matching payments,
              and flagging odd entries so month-end is a short check-in, not a
              scramble.
            </li>
            <li>
              <strong>Intake and scheduling.</strong> New customer forms,
              appointment reminders, and the back-and-forth around reschedules.
            </li>
            <li>
              <strong>Follow-ups.</strong> Quotes that went quiet, unpaid
              invoices, and the check-ins you keep meaning to send.
            </li>
            <li>
              <strong>Inbox.</strong> Sorting what matters, filing the rest, and
              drafting the replies you write over and over.
            </li>
          </ul>
        </section>
        <section>
          <h2>How it starts</h2>
          <p>
            We start with a pilot. We’ll talk through what’s piling up, pick the
            first thing to fix, and agree in writing on exactly what I’ll do
            before I begin. After the pilot, you decide whether ongoing care
            makes sense for you.
          </p>
        </section>
        <section className="ops-pricing" aria-labelledby="ops-pricing-title">
          <h2 id="ops-pricing-title">What it costs</h2>
          <dl>
            <div>
              <dt>Pilot</dt>
              <dd className="ops-price">{usd(opsPricing.pilot)}</dd>
              <dd>
                A fixed-price first project. We agree on the exact work and the
                price in writing before I start.
              </dd>
            </div>
            <div>
              <dt>Care</dt>
              <dd className="ops-price">{`${usd(opsPricing.care)} a month`}</dd>
              <dd>
                Ongoing help after the pilot, if you want me to keep things tidy
                and take the next batch of admin off your plate.
              </dd>
            </div>
          </dl>
          <p>
            Tell me what’s on your plate. We’ll have a short call, and if it
            looks like a good fit, I’ll send over a simple plan for the first
            project. If I can’t help, I’ll say so.
          </p>
          <IntroCallLink surface="ops" className="intro-call-button" />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
