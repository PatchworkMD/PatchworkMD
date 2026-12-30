import type { ProductPage } from '../../lib/products';

export const supportEmail = 'support@patchworkmd.dev';

/**
 * Where beta access comes from while there is no public TestFlight invite.
 * The address is the one recorded for 2DO beta requests.
 */
export const betaAccessUrl =
  'mailto:hello@patchworkmd.dev?subject=2DO%20beta%20access';

/** The iPhone motion study shown on the landing page. */
export const film: NonNullable<ProductPage['film']> = {
  src: '/2do-iphone-motion.mp4',
  poster: '/social/2d0-v1.png',
  label: '2DO product film showing the whiteboard app on a real iPhone',
  caption: '2DO · iPhone motion study · 5-second silent product film',
};

export const TESTFLIGHT_URL = '[TESTFLIGHT LINK]';

export function testflightLink(value: string = TESTFLIGHT_URL): string | null {
  const trimmed = value.trim();
  if (!trimmed || /^\[.*\]$/.test(trimmed)) return null;
  const url = new URL(trimmed);
  if (
    url.protocol !== 'https:' ||
    url.hostname !== 'testflight.apple.com' ||
    url.port ||
    url.username ||
    url.password ||
    !/^\/join\/[A-Za-z0-9]+$/.test(url.pathname) ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      'TESTFLIGHT_URL must be a public TestFlight invite: https://testflight.apple.com/join/<code>.',
    );
  }
  return url.href;
}

/** The App Store page. A placeholder until Apple approves 2DO; set it on approval day. */
export const APP_STORE_URL = '[APP STORE LINK]';

export function appStoreLink(value: string = APP_STORE_URL): string | null {
  const trimmed = value.trim();
  if (!trimmed || /^\[.*\]$/.test(trimmed)) return null;
  const url = new URL(trimmed);
  if (
    url.protocol !== 'https:' ||
    url.hostname !== 'apps.apple.com' ||
    url.port ||
    url.username ||
    url.password ||
    !/^\/(?:[a-z]{2}\/)?app\/(?:[a-z0-9-]+\/)?id6809248837$/.test(
      url.pathname,
    ) ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      'APP_STORE_URL must be the 2DO App Store page: https://apps.apple.com/app/id6809248837.',
    );
  }
  return url.href;
}

/**
 * 2DO 1.2 plans, locked by Austin on 2026-12-30: Plus is sold as a 3-month
 * plan (com.hey2do.plus.threemonth) or a one-time lifetime purchase
 * (com.hey2do.plus.lifetime). Earlier Remove Ads and monthly Plus purchases
 * still unlock and restore. Exact prices are not restated here until
 * reaffirmed; Apple shows them in the app before you buy.
 */
export const plans = {
  plus: '2DO Plus',
  threeMonth: 'a 3-month plan',
  lifetime: 'a one-time lifetime purchase',
  earlierMonthly: 'a monthly 2DO Plus subscription',
  removeAds: 'Remove Ads',
} as const;

export const appleCancelUrl = 'https://support.apple.com/en-us/118428';
export const appleRefundUrl = 'https://support.apple.com/en-us/118223';
