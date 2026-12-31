import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { inquiries } from "@/lib/inquiries";

export const metadata: Metadata = { robots: { index: false, follow: true } };
export const dynamicParams = false;

export function generateStaticParams() {
  return inquiries.map(item => ({ slug: item.slug }));
}

export default async function LegacyInquiry({ params }: PageProps<"/research/[slug]">) {
  const { slug } = await params;
  permanentRedirect(`/labs/${slug}/`);
}
