import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { artists } from "@/lib/content";
export const metadata: Metadata = { robots: { index: false, follow: true } };
export const dynamicParams = false;
export function generateStaticParams() { return artists.map(artist => ({ handle: artist.handle })); }
export default async function LegacyArtist({ params }: PageProps<"/artists/[handle]">) {
  const { handle } = await params;
  permanentRedirect(`/awara/people/${handle}/`);
}
