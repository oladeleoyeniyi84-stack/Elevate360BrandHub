import assert from "node:assert/strict";
import test from "node:test";
import { addDiscoveryContent } from "./seo/discoveryContent";

const html = '<div id="root"><!-- seo:discovery --></div>';
const meta = { title: "Git & code | Elevate360Official", description: "<Guide>", ogType: "article" as const };

test("homepage includes crawlable, escaped links for public articles", async () => {
  const result = await addDiscoveryContent(html, "/", meta, async () => [
    { slug: "git-blob", title: "Git & <code>" },
    { slug: '" onclick="bad', title: "Invalid slug" },
  ]);
  assert.match(result, /<a href="\/blog\/git-blob">Git &amp; &lt;code&gt;<\/a>/);
  assert.doesNotMatch(result, /onclick|Invalid slug/);
});

test("homepage keeps blog navigation if the post lookup fails", async () => {
  const result = await addDiscoveryContent(html, "/", meta, async () => { throw new Error("offline"); });
  assert.match(result, /href="\/blog"/);
});

test("article HTML contains an escaped heading and excerpt without a feed lookup", async () => {
  const result = await addDiscoveryContent(html, "/blog/git-blob", meta, async () => { assert.fail("unexpected lookup"); });
  assert.match(result, /<h1>Git &amp; code<\/h1><p>&lt;Guide&gt;<\/p>/);
});

test("unrelated routes do not look up posts or gain article content", async () => {
  const result = await addDiscoveryContent(html, "/work", meta, async () => { assert.fail("unexpected lookup"); });
  assert.equal(result, '<div id="root"></div>');
});
