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
}: PageProps<"/awara/people/[handle]">): Promise<Metadata> {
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
        <p className={s.role}>AWARA / KHOJJ</p>
        <p className={s.loadingTitle} role="status">
          Opening artist…
        </p>
      </div>
    </div>
  );
}
export default function ArtistPage({ params }: PageProps<"/awara/people/[handle]">) {
  return (
    <div className={s.page}>
      <Link href="/awara/" className={s.back}>
        ← Back to Awara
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
  params: PageProps<"/awara/people/[handle]">["params"];
}) {
  const { handle } = await params;
  const artist = artists.find((item) => item.handle === handle);
  if (!artist) notFound();
  const chapter = chapters.find((item) => item.name === artist.chapter);
  const portrait = collectivePortraits[artist.handle];
  return (
    <>
      <PageSchema page={artistSeo(artist)} entity={artist.bio ? { "@type": "Person", name: artist.name, description: artist.bio, url: canonicalUrl(`/awara/people/${artist.handle}/`), ...(artist.instagram ? { sameAs: [artist.instagram] } : {}), affiliation: { "@id": organizationId } } : undefined} />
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
                  .split(/[\s/]+/)
                  .filter(Boolean)
                  .map((word) => word[0])
                  .slice(0, 2)
                  .join("")}
              </span>
              <span className={s.portraitNote}>WORKED WITH KHOJJ</span>
            </>
          )}
        </div>
        <div>
          <p className={s.role}>{artist.role ?? "Worked with Khojj"}</p>
          <h1 data-editorial-reveal="rise">{artist.name}</h1>
          {artist.bio && <p className={s.bio}>{artist.bio}</p>}
          <div className={s.links}>
            {artist.instagram && <a
              href={artist.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Instagram <span>↗</span>
            </a>}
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
