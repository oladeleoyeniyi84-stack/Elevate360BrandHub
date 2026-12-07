const MARKER = "<!-- seo:discovery -->";
const SLUG = /^[a-z0-9][a-z0-9-]{0,199}$/;
type Article = { slug: string; title: string };
type Preview = { ogType: "website" | "article"; title: string; description: string };

function escape(value: string): string {
  return value.replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[ch] ?? ch);
}

// This fallback is ordinary HTML for all clients. React replaces it when ready.
export async function addDiscoveryContent(
  html: string,
  path: string,
  meta: Preview,
  latest: () => Promise<Article[]>,
): Promise<string> {
  if (!html.includes(MARKER)) return html;
  let content = "";
  if (path === "/") {
    const posts = await latest().catch(() => []);
    const links = posts.filter(post => SLUG.test(post.slug)).slice(0, 3).map(post =>
      `<li><a href="/blog/${post.slug}">${escape(post.title)}</a></li>`,
    );
    content = `<main><h1>Elevate360Official</h1><h2>Latest articles</h2>${links.length ? `<ul>${links.join("")}</ul>` : ""}<p><a href="/blog">View all articles</a></p></main>`;
  } else if (path.startsWith("/blog/") && meta.ogType === "article") {
    const title = meta.title.replace(/ \| Elevate360Official$/, "");
    content = `<main><article><h1>${escape(title)}</h1><p>${escape(meta.description)}</p></article><p><a href="/blog">View all articles</a></p></main>`;
  }
  return html.replace(MARKER, () => content);
}
