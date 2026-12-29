export const introEmail =
  'mailto:hello@patchworkmd.dev?subject=Project%20intro';

export type BookingConfig = {
  calBookingUrl: string;
  opsCalBookingUrl: string;
};

export type BookingSurface = 'homepage' | 'ops';

const INVALID_BOOKING_URL =
  'Booking URL must be a direct HTTPS cal.com account/event URL without query parameters.';

export function bookingDestination(value: string): string {
  if (typeof value !== 'string') {
    throw new Error(INVALID_BOOKING_URL);
  }
  const trimmed = value.trim();
  if (!trimmed) return introEmail;
  const url = new URL(trimmed);
  const rawSegments = url.pathname.replace(/\/$/, '').split('/');
  const [, account, event] = rawSegments;
  if (
    url.protocol !== 'https:' ||
    url.hostname !== 'cal.com' ||
    url.port ||
    url.username ||
    url.password ||
    rawSegments.length !== 3 ||
    rawSegments[0] !== '' ||
    !account ||
    !event ||
    !/^[a-zA-Z0-9_-]+$/.test(account) ||
    !/^[a-zA-Z0-9_-]+$/.test(event) ||
    url.search ||
    url.hash
  ) {
    throw new Error(INVALID_BOOKING_URL);
  }
  return `https://cal.com/${account}/${event}`;
}

export function bookingDestinations(config: BookingConfig): {
  homepage: string;
  ops: string;
} {
  const record = config as unknown as Record<string, unknown>;
  if (
    !record ||
    typeof record !== 'object' ||
    Array.isArray(record) ||
    typeof record.calBookingUrl !== 'string' ||
    typeof record.opsCalBookingUrl !== 'string' ||
    Object.keys(record).some(
      (key) => key !== 'calBookingUrl' && key !== 'opsCalBookingUrl',
    )
  ) {
    throw new Error(
      'Booking configuration must contain string calBookingUrl and opsCalBookingUrl keys only.',
    );
  }
  const homepage = bookingDestination(record.calBookingUrl);
  const ops = bookingDestination(record.opsCalBookingUrl);
  if (homepage !== introEmail && homepage.toLowerCase() === ops.toLowerCase()) {
    throw new Error(
      'Homepage and PatchworkMD Ops booking URLs must be separate Cal.com events.',
    );
  }
  return { homepage, ops };
}
