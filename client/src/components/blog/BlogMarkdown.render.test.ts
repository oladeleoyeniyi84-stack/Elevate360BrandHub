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

test("canonical blog title suppresses only initial H1 without changing source or illustration", () => {
  const body = [
    "# Git Blob Explained: How Git Really Stores Your Code Behind the Scenes",
    "",
    "### Understanding Git objects",
    "",
    "## 4. Core Git Internals",
    "",
    "![Architecture](/api/blog-media/aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee)",
    "",
    "*An accurate technical diagram.*",
    "",
    "## 5. Staging",
    "",
    "The next section.",
  ].join("\\n").replace(/\\\\n/g, "\\n");
  const defaultHtml = render(body);
  const withTitle = renderToStaticMarkup(createElement(BlogMarkdown, { body, suppressLeadingH1: true }));
  assert.match(defaultHtml, /Git Blob Explained: How Git Really Stores Your Code/);
  assert.doesNotMatch(withTitle, /Git Blob Explained: How Git Really Stores Your Code/);
  assert.match(withTitle, /Understanding Git objects/);
  assert.match(withTitle, /alt="Architecture"/);
  assert.match(withTitle, /An accurate technical diagram/);
  assert.match(withTitle, /5. Staging/);
  assert.ok(body.startsWith("# Git Blob Explained"));
});

test("title suppression leaves later H1s intact and never drops an opening paragraph", () => {
  const html = renderToStaticMarkup(createElement(BlogMarkdown, {
    body: "Intro paragraph.\\n\\n# Later heading\\n\\nContent",
    suppressLeadingH1: true
  }));
  assert.match(html, /Intro paragraph/);
  assert.match(html, /Later heading/);
});
