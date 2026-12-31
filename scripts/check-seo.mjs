import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { join } from "node:path";

// Check the actual package sent to Cloudflare, without executing browser JavaScript.
const origin = "https://fromkhojj.com";
const directory = "dist";
const decode = value => value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const tags = (html, tag) => [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, "g"))].map(match => {
  const attributes = {};
  for (const [, key, value] of match[0].matchAll(/([\w:-]+)="([^"]*)"/g)) attributes[key] = decode(value);
  return attributes;
});
const meta = (html, key) => tags(html, "meta").find(tag => tag.name === key || tag.property === key)?.content;
const canonical = html => tags(html, "link").filter(tag => tag.rel === "canonical").map(tag => tag.href);
const htmlAt = path => readFile(join(directory, path, "index.html"), "utf8");
const sitemap = await readFile(join(directory, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => decode(match[1]));
assert(urls.length >= 15, "Public pages missing from sitemap");
assert.equal(new Set(urls).size, urls.length, "Duplicate sitemap URLs");
const titles = new Set();

for (const url of urls) {
  const parsed = new URL(url);
  assert.equal(parsed.origin, origin);
  assert(!/^\/(research|artists)(?:\/|$)/.test(parsed.pathname), `Legacy URL in sitemap: ${url}`);
  assert(parsed.pathname.endsWith("/") && !parsed.search && !parsed.hash, `Unclean canonical: ${url}`);
  const html = await htmlAt(parsed.pathname);
  assert.deepEqual(canonical(html), [url], `Canonical mismatch: ${url}`);
  const title = decode(html.match(/<title>([^<]+)<\/title>/)?.[1] ?? "");
  assert(title && !titles.has(title), `Missing or duplicate title: ${url}`);
  titles.add(title);
  assert(meta(html, "description")?.length >= 30, `Missing description: ${url}`);
  assert(!meta(html, "robots")?.includes("noindex"), `Noindex URL in sitemap: ${url}`);
  assert.equal(meta(html, "og:url"), url, `Share URL mismatch: ${url}`);
  assert.equal(meta(html, "og:title"), title, `Share title mismatch: ${url}`);
  assert.equal(meta(html, "og:description"), meta(html, "description"), `Share description mismatch: ${url}`);
  assert.equal(meta(html, "twitter:card"), "summary_large_image");
  const image = new URL(meta(html, "og:image"));
  assert.equal(image.origin, origin);
  await access(join(directory, image.pathname));
  const graphs = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
  const nodes = graphs.flatMap(graph => graph["@graph"] ?? [graph]);
  const ids = nodes.map(node => node["@id"]).filter(Boolean);
  assert.equal(ids.length, new Set(ids).size, `Duplicate structured entity IDs: ${url}`);
  assert(nodes.some(node => node["@type"] === "Organization" && node.email === "fromkhojj@gmail.com"), `Organization missing: ${url}`);
  assert(nodes.some(node => node["@type"] === "WebSite"), `Website entity missing: ${url}`);
  assert(nodes.some(node => node["@id"] === `${url}#page`), `Page entity missing: ${url}`);
  if (parsed.pathname !== "/") assert(nodes.some(node => node["@type"] === "BreadcrumbList"), `Breadcrumb missing: ${url}`);
  assert(/<h1\b/.test(html), `Missing page heading: ${url}`);
  for (const link of tags(html, "a")) {
    assert(!/^\/(research|artists)(?:\/|$)/.test(link.href ?? ""), `Outdated link on ${url}: ${link.href}`);
  }
}

for (const path of ["/labs/ferments/", "/labs/cacao-husk-plastics/"]) {
  assert(!urls.includes(`${origin}${path}`));
  assert(meta(await htmlAt(path), "robots")?.includes("noindex"), `Holding page should be noindex: ${path}`);
}
for (const path of ["/brand/", "/colour-study/", "/chapters/elsewhere/", "/chapters/what-the-land-knows/"]) {
  assert(!urls.includes(`${origin}${path}`), `Internal/redirect URL in sitemap: ${path}`);
}
const robots = await readFile(join(directory, "robots.txt"), "utf8");
assert(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
assert(/User-Agent: \*/i.test(robots) && /Allow: \/(?:\s|$)/i.test(robots));
assert(!/Disallow: \/(?:\s|$)/i.test(robots), "Public crawling accidentally blocked");
assert((await htmlAt("/")).includes("Khojj is an independent cultural studio rooted in India."), "Studio answer missing from static HTML");
console.log(`SEO checks passed: ${urls.length} canonical pages, unique metadata, share images, structured data, sitemap and robots.`);

const redirects = (await readFile(join(directory, "_redirects"), "utf8"))
  .trim().split(/\n/).map(line => line.trim().split(/\s+/));
for (const suffix of ["", "/pokkali-rice", "/ferments", "/cacao-husk-plastics"]) {
  for (const source of [`/research${suffix}`, `/research${suffix}/`]) {
    assert(redirects.some(([from, to, status]) => from === source && to === `/labs${suffix}/` && status === "301"), `Labs redirect missing: ${source}`);
  }
}
console.log("Labs migration checks passed: legacy redirects and current internal links.");

const awara = await htmlAt("/awara/");
assert(awara.includes("data-awara-world"), "Awara world missing");
assert(awara.includes('aria-label="Awara navigation"'), "Awara navigation missing");
assert(!awara.includes("data-site-header"), "Studio header should not appear inside Awara");
assert(awara.includes("data-awara-journey"), "Awara welcome journey missing");
assert(!awara.includes("TAKE A SEAT") && !awara.includes("Broke Meals terrace"), "Retired room still present");
const firstName = tags(awara, "input").find(input => input.id === "awara-first-name");
assert(firstName && !firstName.name && Object.hasOwn(firstName, "required"), "Entry requires a name without exposing it through native URL submissions");
assert(awara.includes("data-awara-gate") && !awara.includes("Come in without a name"), "Awara entry must not expose an anonymous bypass");
assert(awara.indexOf('id="what-is-awara"') < awara.indexOf('id="why-awara"') && awara.indexOf('id="why-awara"') < awara.indexOf('id="be-an-awara"') && awara.indexOf('id="be-an-awara"') < awara.indexOf('id="people"'), "Awara must introduce the collective and invitation before the people");
for (const [from, to, status] of redirects.filter(([from]) => from.startsWith("/artists"))) {
  assert.equal(status, "301", `Permanent Awara redirect missing: ${from}`);
  assert(to.startsWith("/awara/"));
  await access(join(directory, to, "index.html"));
}
console.log("Awara checks passed: independent shell, current links and legacy redirects.");
