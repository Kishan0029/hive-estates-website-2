// Writes static HTML (head, content, data) for every public route, plus sitemap.xml and robots.txt.
// Runs after `vite build` and the SSR build of src/entry-server.tsx.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const { loadListings, render, routes, SITE_URL } = await import("../dist-ssr/entry-server.js");

const dist = path.resolve("dist");
const template = await readFile(path.join(dist, "index.html"), "utf8");
if (!/<!--seo:start-->[\s\S]*<!--seo:end-->/.test(template) || !template.includes('<div id="root"></div>')) {
  throw new Error("index.html is missing the seo markers or the empty #root element");
}

let listings = null;
try {
  listings = await loadListings();
  console.log(`prerender: ${listings.length} active listings`);
} catch (error) {
  // On Vercel, fail so the previous deployment stays live instead of shipping a sitemap with no properties.
  if (process.env.VERCEL) throw error;
  console.warn(`prerender: WARNING, listings unavailable (${error.message}); property pages skipped`);
}

// Untouched shell for admin and for listings published after this build (see vercel.json).
await writeFile(path.join(dist, "app.html"), template);

async function writePage(url, file) {
  const { html, head, seo, state } = render(url, listings);
  const data = state
    ? `<script id="__STATE__" type="application/json">${JSON.stringify(state).replace(/</g, "\\u003c")}</script>`
    : "";
  const page = template
    .replace(/<!--seo:start-->[\s\S]*<!--seo:end-->/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>${data}`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, page);
  return seo;
}

const sitemap = [];
for (const { url, lastmod } of routes(listings ?? [])) {
  const seo = await writePage(url, path.join(dist, url, "index.html"));
  if (!seo.noindex) sitemap.push({ loc: `${SITE_URL}${url}`, lastmod });
}
await writePage("/404", path.join(dist, "404.html"));

await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap
  .map((e) => `  <url><loc>${e.loc}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ""}</url>`)
  .join("\n")}
</urlset>
`,
);
await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`prerender: ${sitemap.length} URLs in sitemap`);
process.exit(0); // the Supabase client keeps timers open
