import { canonicalUrl, organizationId, websiteId, type SeoPage } from "@/lib/seo";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // Treat future CMS/editor text as data, never executable markup.
  const json = JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function PageSchema({ page, entity, items }: {
  page: SeoPage;
  entity?: Record<string, unknown>;
  items?: { path: string; title: string }[];
}) {
  const url = canonicalUrl(page.path);
  const breadcrumbs = [{ path: "/", title: "Khojj" }, ...(page.parent ? [page.parent] : []), { path: page.path, title: page.title }];
  const graph: Record<string, unknown>[] = [{
    "@type": page.type ?? "WebPage", "@id": `${url}#page`, url,
    name: page.title, description: page.description, inLanguage: "en",
    isPartOf: { "@id": websiteId }, about: { "@id": organizationId },
    ...(page.path !== "/" ? { breadcrumb: { "@id": `${url}#breadcrumbs` } } : {}),
    ...(entity ? { mainEntity: { "@id": `${url}#entity` } } : {}),
    ...(items ? { mainEntity: { "@id": `${url}#index` } } : {}),
  }];
  if (page.path !== "/") graph.push({
    "@type": "BreadcrumbList", "@id": `${url}#breadcrumbs`,
    itemListElement: breadcrumbs.map((item, index) => ({
      "@type": "ListItem", position: index + 1, name: item.title, item: canonicalUrl(item.path),
    })),
  });
  if (entity) graph.push({ ...entity, "@id": `${url}#entity` });
  if (items) graph.push({
    "@type": "ItemList", "@id": `${url}#index`, name: page.title,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem", position: index + 1, name: item.title, url: canonicalUrl(item.path),
    })),
  });
  return <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />;
}
