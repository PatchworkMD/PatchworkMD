# 3. Separate free homepage and PatchworkMD Ops booking destinations

Date: 2026-12-29
Status: Accepted

## Context

[ADR 0002](0002-direct-cal-com-link-with-email-fallback.md) routed every intro-call CTA through one key, `calBookingUrl` in `lib/booking-config.json`. PatchworkMD Ops (`/ops`) is a separate small-business service from the homepage Product and software portfolio. Homepage intro calls stay free, while PatchworkMD Ops booking terms (including whether booking takes a deposit, any amount, and any refund policy) remain undecided. Sharing one key would couple homepage intro calls to `/ops` scheduling terms and prevent configuring them independently.

## Decision

Split `lib/booking-config.json` into two validated keys, both empty until live URLs are authorized:

- `calBookingUrl`: free homepage intro-call event.
- `opsCalBookingUrl`: PatchworkMD Ops booking event on `/ops`.

Each key independently validates as a direct `https://cal.com/<account>/<event>` URL without query, fragment, or repeated slashes, normalizes an optional single trailing slash, and falls back to `mailto:hello@patchworkmd.dev?subject=Project%20intro` when empty. Configuring both keys to the same non-empty Cal.com event fails validation. Neither surface implies paid booking or a deposit while Ops booking terms remain undecided.

## Consequences

- Homepage and `/ops` bookings can stay on email fallback or go live independently without affecting each other.
- Homepage intro calls remain free regardless of how PatchworkMD Ops scheduling is configured later.
- Validation rejects malformed configs and duplicate non-empty event URLs across `calBookingUrl` and `opsCalBookingUrl` at build and test time.
