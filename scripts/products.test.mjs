import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
  availabilityOf,
  indexedProducts,
  nameOf,
  products,
  resolveProduct,
  stageOf,
} from '../lib/products.ts';

test('a catalogue slug resolves to its Product page', () => {
  const resolution = resolveProduct('unicycle');
  assert.equal(resolution.kind, 'page');
  assert.equal(resolution.product.name, 'UNICYCLE');
  assert.equal(
    resolution.product.page.release,
    'Locally tested candidate · 0.1.0',
  );
});

test('an alias permanently redirects to the canonical Product page', () => {
  assert.deepEqual(resolveProduct('localmodelfit'), {
    kind: 'redirect',
    to: '/localmodelmatch',
  });
  assert.deepEqual(resolveProduct('2d0'), { kind: 'redirect', to: '/2do' });
});

test('unknown slugs and hand-built Product pages are missing from the route', () => {
  for (const slug of [
    'nope',
    'orbit',
    'openngp',
    '2do',
    'constructor',
    '__proto__',
  ]) {
    assert.deepEqual(resolveProduct(slug), { kind: 'missing' }, slug);
  }
});

test('the homepage index lists OpenNGP, 2DO, Dreamer, and Orbit with their Stage', () => {
  assert.deepEqual(
    indexedProducts().map(({ name, href, stage }) => [name, href, stage]),
    [
      ['OpenNGP', '/openngp', 'In development'],
      ['2DO', '/2do', 'In development'],
      ['Dreamer', '/dreamer', 'In development'],
      ['Orbit', '/orbit', 'Release candidate'],
    ],
  );
});

test('the 2DO index states the iPhone beta, not a Mac and iPhone release', () => {
  const twoDo = indexedProducts().find(({ name }) => name === '2DO');
  assert.ok(twoDo, '2DO is indexed');
  assert.equal(twoDo.index.platform, 'iPhone');
  assert.match(twoDo.index.detail, /iPhone/);
  assert.doesNotMatch(twoDo.index.detail, /Mac and iPhone/);
});

test('the sitemap lists every Product and nothing unknown', () => {
  const sitemap = readFileSync(
    new URL('../public/sitemap.xml', import.meta.url),
    'utf8',
  );
  const paths = [
    ...sitemap.matchAll(/<loc>https:\/\/patchworkmd\.dev(\/[^<]*)<\/loc>/g),
  ]
    .map(([, path]) => path)
    .sort((a, b) => a.localeCompare(b));
  const expected = [
    '/',
    '/2do/privacy',
    '/2do/support',
    '/openngp/faq',
    '/privacy',
    ...products.map((product) => product.href),
  ].sort((a, b) => a.localeCompare(b));
  assert.deepEqual(paths, expected);
});

test('hand-built Product pages read their Stage from the catalogue', () => {
  assert.equal(stageOf('orbit'), 'Release candidate');
  assert.equal(stageOf('openngp'), 'In development');
  assert.throws(() => stageOf('type-b'), /No Stage recorded for type-b/);
});

test('the Duoplex catalogue entry owns the teaser facts', () => {
  assert.equal(nameOf('duoplex'), 'Duoplex');
  assert.equal(stageOf('duoplex'), 'In development');
  assert.equal(availabilityOf('duoplex'), 'Early access by email');
});

test('a Product without its own Release status shows its Stage', () => {
  const resolution = resolveProduct('localmodelmatch');
  assert.equal(resolution.kind, 'page');
  assert.equal(resolution.product.page.release, 'Public preview');
  assert.equal(stageOf('localmodelmatch'), 'Public preview');
});

test('availability facts have one owner and unknown facts fail loudly', () => {
  assert.equal(
    availabilityOf('orbit'),
    'A public signed installer is not available yet.',
  );
  assert.throws(() => availabilityOf('dreamer'), /No availability/);
  assert.throws(() => stageOf('nope'), /No Product nope/);
});
