import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import BlogMarkdown from "./BlogMarkdown";

const render = (body: string) => renderToStaticMarkup(createElement(BlogMarkdown, { body }));

test("renders the draft's bold and italic inline emphasis without stray delimiters", () => {
  const html = render("Git operations *create and move between* objects. This is the *graph* Git navigates. **Blobs** and __trees__.");
  assert.match(html, /<em>create and move between<\/em>/);
  assert.match(html, /<em>graph<\/em>/);
  assert.match(html, /<strong[^>]*>Blobs<\/strong>/);
  assert.match(html, /<strong[^>]*>trees<\/strong>/);
  assert.doesNotMatch(html, /\*graph\*/);
});

test("supports inline code, strike, links, headings, lists, and fenced code without executing HTML", () => {
  const html = render("# Title\n\nUse `git add` and ~~avoid~~ errors. [Git](https://git-scm.com).\n\n1. First\n2. Second\n\n```bash\necho test\n```\n\n<script>alert(1)</script>");
  assert.match(html, /role="heading"/);
  assert.match(html, /<code[^>]*>git add<\/code>/);
  assert.match(html, /<del>avoid<\/del>/);
  assert.match(html, /<ol/);
  assert.match(html, /<pre/);
  assert.match(html, /href="https:\/\/git-scm.com"/);
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;/);
});

test("renders only same-origin allowed media, with caption and alt text", () => {
  const safe = render("![Git architecture](/api/blog-media/aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee)\n\n*Core Git Internals — Content and History.*");
  assert.match(safe, /<img[^>]*alt="Git architecture"/);
  assert.match(safe, /<figcaption/);
  const unsafe = render("![Tracker](javascript:alert(1))");
  assert.doesNotMatch(unsafe, /<img/);
});
