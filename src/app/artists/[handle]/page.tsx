import { PageSchema } from "@/components/Seo";
import { pageMetadata, artistSeo, organizationId, canonicalUrl } from "@/lib/seo";
import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "@/components/motion/TransitionLink";
import { artists, chapters } from "@/lib/content";
import { artistWorks } from "@/lib/artist-work";
import { collectivePortraits } from "@/lib/collective-portraits";
import { chapterHref } from "@/lib/project-links";
import { ArtistWorkGallery } from "@/components/refined/ArtistWorkGallery";
import s from "@/components/refined/artist-profile.module.css";
export function generateStaticParams() {
  return artists.map((artist) => ({ handle: artist.handle }));
}
export async function generateMetadata({
  params,
}: PageProps<"/artists/[handle]">): Promise<Metadata> {
  const { handle } = await params;
  const artist = artists.find((item) => item.handle === handle);
  return artist ? pageMetadata(artistSeo(artist)) : {};
}
function ProfileSkeleton() {
  return (
    <div className={`${s.profile} ${s.skeleton}`} aria-busy="true">
      <div className={s.portrait}>
        <span className={s.loadingEye} aria-hidden="true" />
      </div>
      <div>
        <p className={s.role}>THE KHOJJ COLLECTIVE</p>
        <p className={s.loadingTitle} role="status">
          Opening artist…
        </p>
      </div>
    </div>
  );
}
export default function ArtistPage({ params }: PageProps<"/artists/[handle]">) {
  return (
    <div className={s.page}>
      <Link href="/artists" className={s.back}>
        ← Back to the collective
      </Link>
      <Suspense fallback={<ProfileSkeleton />}>
        <ArtistContent params={params} />
      </Suspense>
    </div>
  );
}
async function ArtistContent({
  params,
}: {
  params: PageProps<"/artists/[handle]">["params"];
}) {
  const { handle } = await params;
  const artist = artists.find((item) => item.handle === handle);
  if (!artist) notFound();
  const chapter = chapters.find((item) => item.name === artist.chapter);
  const portrait = collectivePortraits[artist.handle];
  return (
    <>
      <PageSchema page={artistSeo(artist)} entity={{ "@type": "Person", name: artist.name, description: artist.bio, url: canonicalUrl(`/artists/${artist.handle}/`), sameAs: [`https://www.instagram.com/${artist.handle}/`], affiliation: { "@id": organizationId } }} />
      <header className={s.profile}>
        <div className={s.portrait}>
          {portrait ? (
            <Image
              src={portrait.src}
              alt={portrait.alt}
              fill
              sizes="(max-width:750px) 100vw, 40vw"
              style={{
                objectFit: "cover",
                objectPosition: portrait.position ?? "center",
              }}
              preload
            />
          ) : (
            <>
              <span className={s.initials} aria-hidden="true">
                {artist.name
                  .split(" ")
                  .map((word) => word[0])
                  .slice(0, 2)
                  .join("")}
              </span>
              <span className={s.portraitNote}>IN THE KHOJJ COLLECTIVE</span>
            </>
          )}
        </div>
        <div>
          <p className={s.role}>{artist.role}</p>
          <h1 data-editorial-reveal="rise">{artist.name}</h1>
          <p className={s.bio}>{artist.bio}</p>
          <div className={s.links}>
            <a
              href={`https://www.instagram.com/${artist.handle}/`}
              target="_blank"
              rel="noreferrer"
            >
              Instagram <span>↗</span>
            </a>
            <a href="#artist-work">
              Explore the work <span>↓</span>
            </a>
          </div>
        </div>
      </header>
      <div id="artist-work" style={{ scrollMarginTop: 95 }}>
        <ArtistWorkGallery
          works={artistWorks.filter(
            (work) => work.artistHandle === artist.handle,
          )}
          artistName={artist.name}
        />
      </div>
      {chapter && (
        <div className={s.withKhojj}>
          <span>WITH KHOJJ / {artist.chapter}</span>
          <Link href={chapterHref(chapter.slug)}>
            Explore the collaboration <span>↗</span>
          </Link>
        </div>
      )}
    </>
  );
}

export const dynamicParams = false;
