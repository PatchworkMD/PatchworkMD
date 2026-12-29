import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { opsPricing } from '../lib/ops-pricing.ts';

const root = new URL('../', import.meta.url);
const priceOwners = new Set(['lib/ops-pricing.ts', 'app/2do/facts.ts']);
const siteSources = () =>
  ['app', 'components', 'lib'].flatMap((dir) =>
    readdirSync(new URL(dir, root), { recursive: true })
      .filter((file) => /\.(tsx?|json|mjs)$/.test(file))
      .map((file) => `${dir}/${file}`),
  );

test('PatchworkMD Ops prices match the approved Pilot and Care amounts', () => {
  assert.deepEqual(opsPricing, { pilot: 750, care: 500 });
});

test('every price in the site source comes from one config constant', () => {
  const sources = siteSources();
  assert.ok(sources.includes('app/ops/page.tsx'), 'the Ops page is scanned');
  const scattered = sources.filter(
    (file) =>
      !priceOwners.has(file) &&
      /\$\d/.test(readFileSync(new URL(file, root), 'utf8')),
  );
  assert.deepEqual(scattered, []);
});

test('Ops pricing binds its CTA to the Ops booking surface without deposit commitments', () => {
  const home = readFileSync(new URL('app/page.tsx', root), 'utf8');
  const ops = readFileSync(new URL('app/ops/page.tsx', root), 'utf8');
  assert.doesNotMatch(home, /\bsurface\s*=|opsCalBookingUrl/);
  assert.match(ops, /<IntroCallLink\b[^>]*\bsurface=(?:"ops"|\{'ops'\})/);
  assert.doesNotMatch(ops, /\bcalBookingUrl\b|deposit/i);

  const depositLeaks = siteSources().filter((file) =>
    /deposit|balanceOnDelivery/i.test(
      readFileSync(new URL(file, root), 'utf8'),
    ),
  );
  assert.deepEqual(depositLeaks, []);
});
