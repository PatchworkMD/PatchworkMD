import { pageMetadata } from '../../lib/seo';
import { SiteFooter, SiteHeader } from '../../components/SiteChrome';
import CursorStage from './CursorStage';
import './pullcord.css';

// Working name: "Pullcord" is a placeholder until the final public name is
// picked. Every name mention on this page flows from NAME; swap it here.
const NAME = 'Pullcord';

const earlyAccessUrl = `mailto:hello@patchworkmd.dev?subject=${encodeURIComponent(`${NAME} early access`)}`;

export const metadata = pageMetadata(
  `${NAME} — fold your phone into a 60 fps Mac screen`,
  `${NAME} streams your Mac’s screen and sound to your iPhone or iPad, with a keyboard and trackpad built for thumbs. In development; early access by email.`,
  '/pullcord',
  'patchwork',
);

export default function Pullcord() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="site-information pullcord">
        <section
          className="intro pullcord-cover"
          aria-labelledby="pullcord-title"
        >
          <div className="pullcord-copy">
            <p className="eyebrow">
              {NAME} · iPhone &amp; iPad · in development
            </p>
            <h1 id="pullcord-title">
              Fold your phone into a 60 fps Mac screen.
            </h1>
            <p className="bio">
              {NAME} streams your Mac’s screen and sound to your iPhone or iPad,
              and gives your thumbs a keyboard and trackpad. Pair once with a QR
              code; reach the same Mac on your network, over Tailscale, or on a
              cable.
            </p>
            <a className="pullcord-cta" href={earlyAccessUrl}>
              Ask about early access <span aria-hidden="true">↗</span>
            </a>
            <p className="pullcord-note">
              Private builds already run on real Macs and an iPhone Duo. No
              public download yet.
            </p>
          </div>
          <CursorStage name={NAME} />
        </section>
        <section aria-labelledby="pullcord-canvas-title">
          <h2 id="pullcord-canvas-title">The canvas gets the pixels.</h2>
          <p>
            The picture is the product. It rides the display at up to 120 Hz on
            ProMotion and 60 frames a second everywhere else, and the pointer
            keeps pace with it. Your Mac’s sound arrives with the picture, in
            sync. Controls stay out of the way until your thumb needs them.
          </p>
        </section>
        <section aria-labelledby="pullcord-duo-title">
          <h2 id="pullcord-duo-title">Built for the Duo, at home on iPad.</h2>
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
        <section aria-labelledby="pullcord-reach-title">
          <h2 id="pullcord-reach-title">Reaches the Mac wherever it is.</h2>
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
        <section aria-labelledby="pullcord-early-title">
          <h2 id="pullcord-early-title">Early access</h2>
          <p>
            {NAME} is in development, and there is no waitlist form to fill in.
            Early access starts with an email. Say what you would use it for,
            and that is how the first invites go out.
          </p>
          <a className="pullcord-cta" href={earlyAccessUrl}>
            Ask about early access <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
