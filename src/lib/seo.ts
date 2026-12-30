import type { Metadata } from "next";
import { site, type Artist, type Chapter } from "./content";
import type { Inquiry } from "./inquiries";
import { projectCovers, inquiryCovers } from "./approved-media";
import { chapterHref } from "./project-links";

export const siteOrigin = "https://fromkhojj.com";
export const organizationId = `${siteOrigin}/#organization`;
export const websiteId = `${siteOrigin}/#website`;
export const defaultSocialImage = "/brand/logo/khojj-lockup-horizontal-ink.png";

export type SeoPage = {
  path: string;
  title: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  image?: string;
  imageAlt?: string;
  index?: boolean;
  parent?: { path: string; title: string };
};

export function absoluteUrl(path: string) {
  return new URL(path, siteOrigin).toString();
}

/** One clean, trailing-slash URL per page; preview queries are never canonical. */
export function canonicalUrl(path: string) {
  const url = new URL(path, siteOrigin);
  url.search = "";
  url.hash = "";
  if (!url.pathname.endsWith("/")) url.pathname += "/";
  return url.toString();
}

export const seoPages = {
  home: { path: "/", title: "KHOJJ: an independent cultural studio", description: "Khojj is an independent cultural studio rooted in India, exploring food, art, space and storytelling through research, original projects and shared experiences." },
  about: { path: "/about/", title: "About Khojj", description: "What Khojj does and why: an independent cultural studio rooted in India, turning research into experiences through food, art, space and storytelling.", type: "AboutPage" },
  practice: { path: "/practice/", title: "Our practice", description: "Explore Khojj’s cultural practice: research, independent projects, brand dinners, gatherings and an artist collective." },
  research: { path: "/research/", title: "Research", description: "Khojj’s ongoing cultural research into food, land, communities and materials, including Pokkali rice and the Kerala wetlands.", type: "CollectionPage" },
  originals: { path: "/chapters/", title: "Originals", description: "Independent cultural projects by Khojj: Tideline, Broke Meals and Francis Itty Cora, tasted. Food, art, space and stories becoming shared experiences.", type: "CollectionPage" },
  gatherings: { path: "/gatherings/", title: "Gatherings", description: "Brand dinners and cultural gatherings by Khojj. Explore the work and collaborate on experiences shaped through food, art, space and conversation.", type: "CollectionPage" },
  collective: { path: "/artists/", title: "Collective", description: "Meet the artists in the Khojj collective and discover their work, practices and collaborations across photography, film, art and design.", type: "CollectionPage" },
  contact: { path: "/contact/", title: "Talk to us", description: "Contact Khojj about a project, collaboration or cultural gathering. Email fromkhojj@gmail.com or find @fromkhojj on Instagram.", type: "ContactPage" },
  collaborate: { path: "/sit-with-us/", title: "Collaborate", description: "Work with Khojj on cultural research, creative collaborations, brand dinners, gatherings and production." },
  press: { path: "/press/", title: "Press", description: "Selected coverage of Khojj, Tideline and What the Land Knows, and conversations about the ideas behind the practice.", type: "CollectionPage" },
} satisfies Record<string, SeoPage>;

export function pageMetadata(page: SeoPage): Metadata {
  const url = canonicalUrl(page.path);
  const title = page.path === "/" ? page.title : `${page.title} · KHOJJ`;
  const image = absoluteUrl(page.image ?? defaultSocialImage);
  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical: url },
    robots: page.index === false
      ? { index: false, follow: true }
      : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    openGraph: {
      type: "website", locale: "en_IN", siteName: site.name,
      title, description: page.description, url,
      images: [{ url: image, alt: page.imageAlt ?? "KHOJJ — an independent cultural studio" }],
    },
    twitter: {
      card: "summary_large_image", title, description: page.description,
      images: [{ url: image, alt: page.imageAlt ?? "KHOJJ — an independent cultural studio" }],
    },
  };
}

export function projectSeo(project: Chapter): SeoPage {
  const image = projectCovers[project.slug] ?? project.images?.[0];
  return {
    path: chapterHref(project.slug), title: project.name, description: project.summary,
    image: image?.src, imageAlt: image?.alt,
    parent: project.kind === "Gathering" ? seoPages.gatherings : seoPages.originals,
  };
}

export function inquirySeo(inquiry: Inquiry): SeoPage {
  const image = inquiryCovers[inquiry.slug];
  return {
    path: `/research/${inquiry.slug}/`, title: inquiry.title, description: inquiry.summary,
    index: inquiry.searchIndexable !== false, parent: seoPages.research,
    image: image?.src, imageAlt: image?.alt,
  };
}

export function artistSeo(artist: Artist): SeoPage {
  return {
    path: `/artists/${artist.handle}/`, title: artist.name, description: artist.bio,
    parent: seoPages.collective,
  };
}

/** Facts already stated in the public About/Contact pages; no invented address or dates. */
export const organizationGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": organizationId,
      name: site.name, alternateName: "Khojj", url: `${siteOrigin}/`,
      description: seoPages.home.description,
      logo: { "@type": "ImageObject", url: absoluteUrl(defaultSocialImage) },
      email: site.email, sameAs: [site.instagram],
    },
    {
      "@type": "WebSite", "@id": websiteId,
      url: `${siteOrigin}/`, name: site.name,
      description: seoPages.home.description, inLanguage: "en",
      publisher: { "@id": organizationId },
    },
  ],
};
