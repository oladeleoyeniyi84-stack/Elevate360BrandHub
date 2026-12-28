import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const pages = [
  ["Bonded Love", "BondedLoveProduct.tsx", "/apps/bondedlove"],
  ["Healthwise Support", "HealthWiseProduct.tsx", "/apps/healthwise"],
] as const;

test("Engineering Updates keeps both suspended apps in an informational Innovation Vault", () => {
  const home = readFileSync("client/src/pages/Home.tsx", "utf8");
  const start = home.indexOf('{/* Engineering Updates / Innovation Vault: information only while apps are suspended */}');
  const end = home.indexOf('{/* Art Studio Section */}', start);
  assert.ok(start >= 0 && end > start, "Innovation Vault section exists ahead of Art Studio");
  const apps = home.slice(start, end);

  assert.match(apps, /data-testid="engineering-updates"/);
  assert.match(apps, /Elevate360 Innovation Vault/);
  assert.match(apps, /In the Vault · Private Development/);
  assert.match(apps, /Not available for public use/);
  assert.match(apps, /No launch date has been announced/);
  assert.match(apps, /href="\/work"/);
  assert.match(apps, /href=\{app\.route\}/);
  assert.match(apps, /aria-label=\{`View \$\{app\.name\} project details`\}/);

  for (const [name,,route] of pages) {
    assert.ok(apps.includes(`name: "${name}"`), `${name} appears in Vault`);
    assert.ok(apps.includes(`route: "${route}"`), `${name} informational route exists`);
  }
  assert.doesNotMatch(apps, /Video Crafter|video-crafter/i);
  assert.doesNotMatch(apps, /Open app|Book now|Buy now|Download app|Join waitlist/i);
  assert.doesNotMatch(apps, /href="\/pricing"|href="https:\/\/(?:crafter|healthwisesupport|bondedlove)/);
});

test("suspended app information pages acknowledge unavailability without selling brand plans as app access", () => {
  for (const [name, file] of pages) {
    const s = readFileSync("client/src/pages/" + file, "utf8");
    assert.match(s, /role="status"[^>]*data-testid="app-unavailable-status"/, name);
    assert.match(s, /temporarily unavailable/, name);
    assert.doesNotMatch(s, /href="\/pricing"/, name);
  }
});

test("retired app is absent from public routing and promotion surfaces", () => {
  for (const file of [
    "client/src/App.tsx", "client/src/pages/Home.tsx", "client/src/pages/Links.tsx",
    "client/src/pages/AboutFounder.tsx", "client/src/pages/PressKit.tsx",
    "client/src/components/WhoWeHelpSection.tsx", "client/src/components/SEO.tsx",
    "client/index.html", "shared/publicRoutes.ts", "shared/conciergeContext.ts",
    "server/seo/llms.ts",
  ]) {
    assert.doesNotMatch(readFileSync(file, "utf8"), /video[ -]?crafter/i, file);
  }
  const routes = readFileSync("shared/publicRoutes.ts", "utf8");
  assert.deepEqual([...routes.matchAll(/path: "(\/apps\/[^"]+)"/g)].map(m => m[1]), pages.map(p => p[2]));
  const home = readFileSync("client/src/pages/Home.tsx", "utf8");
  const table = home.slice(home.indexOf('data-testid="table-product-comparison"'), home.indexOf("</table>", home.indexOf('data-testid="table-product-comparison"')));
  for (const m of table.matchAll(/vals: (\[[^\]]+\])/g)) {
    assert.equal(JSON.parse(m[1]).length, 5, "comparison cells align with five remaining products");
  }
  const html = readFileSync("client/index.html", "utf8");
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    JSON.parse(m[1]);
  }
  assert.doesNotMatch(html, /all three apps|free to download and use|download from the App Store/i);
});
