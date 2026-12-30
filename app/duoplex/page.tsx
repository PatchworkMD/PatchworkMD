import { pageMetadata } from '../../lib/seo';
import { SiteFooter, SiteHeader } from '../../components/SiteChrome';
import { availabilityOf, nameOf, stageOf } from '../../lib/products';
import CursorStage from './CursorStage';
import './duoplex.css';

// Shared product facts live in the catalogue (lib/products.ts); this page
// owns only the editorial copy around them.
const NAME = nameOf('duoplex');
const STAGE = stageOf('duoplex');
const AVAILABILITY = availabilityOf('duoplex');

const earlyAccessUrl = `mailto:hello@patchworkmd.dev?subject=${encodeURIComponent(`${NAME} early access`)}`;

export const metadata = pageMetadata(
  `${NAME} — fold your phone into a 60 fps Mac screen`,
  `${NAME} is Mac on Duo: your Mac’s screen and sound on iPhone or iPad at up to 60 frames a second, with a keyboard and trackpad built for thumbs. ${STAGE}; ${AVAILABILITY.toLowerCase()}.`,
  '/duoplex',
  'patchwork',
);

export default function Duoplex() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="site-information duoplex">
        <section
          className="intro duoplex-cover"
          aria-labelledby="duoplex-title"
        >
          <div className="duoplex-copy">
            <p className="eyebrow">
              {NAME} · Mac on Duo · iPhone &amp; iPad · {STAGE}
            </p>
            <h1 id="duoplex-title">
              Fold your phone into a 60 fps Mac screen.
            </h1>
            <p className="bio">
              {NAME} is Mac on Duo: it streams your Mac’s screen and sound to
              your iPhone or iPad at up to 60 frames a second, and gives your
              thumbs a keyboard and trackpad. Pair once with a QR code; reach
              the same Mac on your network, over Tailscale, or on a cable.
            </p>
            <a className="duoplex-cta" href={earlyAccessUrl}>
              Ask about early access <span aria-hidden="true">↗</span>
            </a>
            <p className="duoplex-note">
              Private builds already run on real Macs and an iPhone Duo. No
              public download yet.
            </p>
          </div>
          <CursorStage name={NAME} />
        </section>
        <section aria-labelledby="duoplex-canvas-title">
          <h2 id="duoplex-canvas-title">The canvas gets the pixels.</h2>
          <p>
            The picture is the product. It rides the display at up to 120 Hz on
            ProMotion and 60 frames a second everywhere else, and the pointer
            keeps pace with it. Your Mac’s sound arrives with the picture, in
            sync. Controls stay out of the way until your thumb needs them.
          </p>
        </section>
        <section aria-labelledby="duoplex-duo-title">
          <h2 id="duoplex-duo-title">Built for the Duo, at home on iPad.</h2>
          <p>
            Prop the Duo half-open and the canvas stands up like a small
            display. Lay it flat and the keys fill the lower half. On iPad, the
            same calm canvas stretches to the bigger screen, with the controls
            riding the system’s Liquid Glass while the picture stays clear.
          </p>
          <p>
            Tap the keys to type. Glide anywhere across them and they become a
            trackpad, with no mode switch and no second surface to find.
          </p>
        </section>
        <section aria-labelledby="duoplex-reach-title">
          <h2 id="duoplex-reach-title">Reaches the Mac wherever it is.</h2>
          <p>
            Pair once by scanning a QR code on the Mac. After that, {NAME} tries
            the routes it already trusts: your own network at home, your tailnet
            through Tailscale when you are away, and a plain cable at the desk.
            Moving between them never asks you to pair again.
          </p>
          <p>
            Every connection is pinned TLS. No accounts, nothing to sign up for.
          </p>
        </section>
        <section aria-labelledby="duoplex-early-title">
          <h2 id="duoplex-early-title">Early access</h2>
          <p>
            {NAME} is {STAGE.toLowerCase()}: {AVAILABILITY.toLowerCase()}. There
            is no waitlist form to fill in — say what you would use it for, and
            that is how the first invites go out.
          </p>
          <a className="duoplex-cta" href={earlyAccessUrl}>
            Ask about early access <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
