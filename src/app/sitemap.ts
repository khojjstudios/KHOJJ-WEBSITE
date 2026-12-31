import type { MetadataRoute } from "next";
import { artists, chapters } from "@/lib/content";
import { inquiries } from "@/lib/inquiries";
import { projectCovers, inquiryCovers } from "@/lib/approved-media";
import { chapterHref } from "@/lib/project-links";
import { absoluteUrl, canonicalUrl, seoPages } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.values(seoPages).map(page => ({ url: canonicalUrl(page.path) })),
    ...chapters.filter(project => project.kind !== "Inquiry").map(project => ({
      url: canonicalUrl(chapterHref(project.slug)),
      ...(projectCovers[project.slug] ? { images: [absoluteUrl(projectCovers[project.slug]!.src)] } : {}),
    })),
    ...inquiries.filter(inquiry => inquiry.searchIndexable !== false).map(inquiry => ({
      url: canonicalUrl(`/labs/${inquiry.slug}/`),
      ...(inquiryCovers[inquiry.slug] ? { images: [absoluteUrl(inquiryCovers[inquiry.slug]!.src)] } : {}),
    })),
    ...artists.map(artist => ({ url: canonicalUrl(`/awara/people/${artist.handle}/`) })),
  ];
}
