import { betaAccessUrl } from './facts';

export default function BetaButton({
  href,
  storeHref = null,
}: {
  href: string | null;
  storeHref?: string | null;
}) {
  // Once 2DO is on the App Store, the store page replaces the beta link.
  if (storeHref) {
    return (
      <a className="twodo-beta" href={storeHref}>
        Get 2DO on the App Store
      </a>
    );
  }
  // With no public TestFlight invite yet, beta access is a real email away.
  return href ? (
    <a className="twodo-beta" href={href}>
      Join the TestFlight beta
    </a>
  ) : (
    <a className="twodo-beta" href={betaAccessUrl}>
      Ask about beta access
    </a>
  );
}
