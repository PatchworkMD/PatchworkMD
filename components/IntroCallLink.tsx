import defaultConfig from '../lib/booking-config.json';
import {
  type BookingConfig,
  type BookingSurface,
  bookingDestinations,
  introEmail,
} from '../lib/booking';

export default function IntroCallLink({
  className,
  surface = 'homepage',
  bookingConfig = defaultConfig,
}: {
  className?: string;
  surface?: BookingSurface;
  bookingConfig?: BookingConfig;
}) {
  const destination = bookingDestinations(bookingConfig)[surface];
  return (
    <a className={className} href={destination}>
      {destination === introEmail
        ? 'Request an intro call'
        : 'Book an intro call'}{' '}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
