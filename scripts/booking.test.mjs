import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
  bookingDestination,
  bookingDestinations,
  introEmail,
} from '../lib/booking.ts';

test('missing booking configuration keeps a working email destination', () => {
  assert.equal(bookingDestination(''), introEmail);
  assert.equal(bookingDestination('  '), introEmail);
});

test('only a direct Cal.com event is accepted and canonicalized', () => {
  assert.equal(
    bookingDestination(' https://cal.com/austin/intro '),
    'https://cal.com/austin/intro',
  );
  assert.equal(
    bookingDestination('https://cal.com/example/ops-intro/'),
    'https://cal.com/example/ops-intro',
  );
  for (const value of [
    'https://cal.com',
    'https://cal.com/austin',
    'https://cal.com/austin/intro//',
    'https://cal.com/austin//intro',
    'https://cal.com//austin/intro',
    'https://cal.com/austin/intro/extra',
    'http://cal.com/austin/intro',
    'https://cal.com.evil.example/austin/intro',
    'https://evil.example/austin/intro',
    'javascript:alert(1)',
    'https://user:pass@cal.com/austin/intro',
    'https://cal.com:8443/austin/intro',
    'https://cal.com/austin/intro?redirect=elsewhere',
    'https://cal.com/austin/intro#fragment',
    'https://cal.com/austin/%2Fintro',
    null,
    undefined,
    42,
  ]) {
    assert.throws(() => bookingDestination(value), String(value));
  }
});

test('homepage and Ops booking destinations resolve across neither, either, and both', () => {
  const freeUrl = 'https://cal.com/example/free-intro';
  const opsUrl = 'https://cal.com/example/ops-intro';

  assert.deepEqual(
    bookingDestinations({ calBookingUrl: '', opsCalBookingUrl: '' }),
    { homepage: introEmail, ops: introEmail },
  );
  assert.deepEqual(
    bookingDestinations({
      calBookingUrl: ` ${freeUrl}/ `,
      opsCalBookingUrl: ' ',
    }),
    { homepage: freeUrl, ops: introEmail },
  );
  assert.deepEqual(
    bookingDestinations({
      calBookingUrl: ' ',
      opsCalBookingUrl: ` ${opsUrl}/ `,
    }),
    { homepage: introEmail, ops: opsUrl },
  );
  assert.deepEqual(
    bookingDestinations({
      calBookingUrl: freeUrl,
      opsCalBookingUrl: opsUrl,
    }),
    { homepage: freeUrl, ops: opsUrl },
  );

  for (const duplicate of [
    opsUrl,
    ' https://cal.com/Example/ops-intro ',
    `${opsUrl}/`,
    'https://CAL.COM/example/ops-intro/',
  ]) {
    assert.throws(
      () =>
        bookingDestinations({
          calBookingUrl: opsUrl,
          opsCalBookingUrl: duplicate,
        }),
      /separate Cal\.com events/,
      duplicate,
    );
  }

  for (const malformedSlash of [
    'https://cal.com/example//ops-intro',
    'https://cal.com//example/ops-intro',
    'https://cal.com/example/ops-intro//',
  ]) {
    assert.throws(
      () =>
        bookingDestinations({
          calBookingUrl: opsUrl,
          opsCalBookingUrl: malformedSlash,
        }),
      /direct HTTPS cal\.com/,
      malformedSlash,
    );
  }

  for (const badConfig of [
    null,
    undefined,
    [],
    {},
    { calBookingUrl: '' },
    { opsCalBookingUrl: '' },
    { calBookingUrl: '', opsCalBookingUrl: null },
    { calBookingUrl: 123, opsCalBookingUrl: '' },
    {
      calBookingUrl: '',
      opsCalBookingUrl: '',
      opsBookingUrl: opsUrl,
    },
  ]) {
    assert.throws(
      () => bookingDestinations(badConfig),
      /calBookingUrl and opsCalBookingUrl/,
    );
  }

  assert.throws(() =>
    bookingDestinations({
      calBookingUrl: 'https://evil.example/example/free-intro',
      opsCalBookingUrl: '',
    }),
  );
  assert.throws(() =>
    bookingDestinations({
      calBookingUrl: '',
      opsCalBookingUrl: 'https://cal.com/example/ops-intro?utm_source=site',
    }),
  );
});

test('checked-in configuration is valid', () => {
  const config = JSON.parse(
    readFileSync(
      new URL('../lib/booking-config.json', import.meta.url),
      'utf8',
    ),
  );
  assert.deepEqual(Object.keys(config).sort(), [
    'calBookingUrl',
    'opsCalBookingUrl',
  ]);
  assert.equal(typeof config.calBookingUrl, 'string');
  assert.equal(typeof config.opsCalBookingUrl, 'string');
  assert.ok(bookingDestinations(config));
});
