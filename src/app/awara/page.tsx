import type { Metadata } from "next";
import { PageSchema } from "@/components/Seo";
import { pageMetadata, seoPages } from "@/lib/seo";
import { artists } from "@/lib/content";
import { AwaraJourney } from "@/components/refined/AwaraJourney";
import { HangingArtists } from "@/components/refined/HangingArtists";

export const metadata: Metadata = pageMetadata(seoPages.awara);

export default function Awara() {
  return (
    <>
      <PageSchema page={seoPages.awara} items={artists.map(artist => ({ path: `/awara/people/${artist.handle}/`, title: artist.name }))} />
      <AwaraJourney>
        <HangingArtists club />
      </AwaraJourney>
    </>
  );
}
