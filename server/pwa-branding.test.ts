import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const publicFile = (path: string) => readFileSync(new URL(`../client/public${path}`, import.meta.url));
const manifest = JSON.parse(publicFile("/manifest.json").toString());

test("Android launcher assets use the current brand with truthful PNG sizes", () => {
  assert.equal(manifest.start_url, "/");
  for (const [sizes, purpose] of [["192x192", "any"], ["512x512", "any"], ["512x512", "maskable"]]) {
    assert.ok(manifest.icons.some((icon: { sizes: string; purpose: string }) => icon.sizes === sizes && icon.purpose === purpose));
  }
  for (const { src, sizes } of [...manifest.icons, ...manifest.shortcuts.flatMap((shortcut: { icons: object[] }) => shortcut.icons)]) {
    assert.match(src, /^\/brand\/elevate360-app-icon-v2-/);
    const file = publicFile(src);
    assert.equal(file.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
    assert.equal(`${file.readUInt32BE(16)}x${file.readUInt32BE(20)}`, sizes);
  }
});

test("the service worker revalidates the manifest without returning a cache hit", async () => {
  const handlers = new Map<string, (event: unknown) => void>();
  const calls: unknown[] = [];
  runInNewContext(publicFile("/sw.js").toString(), {
    URL, self: {
      location: { origin: "https://www.elevate360official.com" },
      addEventListener: (name: string, handler: (event: unknown) => void) => handlers.set(name, handler),
    },
    caches: { match: () => assert.fail("manifest must not use Cache Storage") },
    fetch: (request: unknown, options: { cache: string }) => {
      calls.push([request, options.cache]);
      return Promise.resolve("fresh manifest");
    },
  });
  const request = { url: "https://www.elevate360official.com/manifest.json", mode: "cors" };
  let response: Promise<string> | undefined;
  handlers.get("fetch")!({ request, respondWith: (value: Promise<string>) => { response = value; } });
  assert.equal(await response, "fresh manifest");
  assert.deepEqual(calls, [[request, "no-cache"]]);
});
