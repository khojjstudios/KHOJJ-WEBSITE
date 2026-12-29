"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { artists } from "@/lib/content";
import type { ArtistWork } from "@/lib/artist-work";
import s from "./artist-work.module.css";

export function ArtistWorkGallery({
  works,
  artistName,
}: {
  works: ArtistWork[];
  artistName?: string;
}) {
  const [medium, setMedium] = useState("All work");
  const [selected, setSelected] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const published = works.filter((work) => work.published);
  const options = [
    "All work",
    ...new Set(published.map((work) => work.medium)),
  ];
  const shown = published.filter(
    (work) => medium === "All work" || work.medium === medium,
  );
  const active = published.find((work) => work.id === selected);
  useEffect(() => {
    const element = dialog.current;
    const video = player.current;
    if (!active || !element) return;
    element.showModal();
    return () => {
      video?.pause();
      element.close();
    };
  }, [active]);
  if (!published.length)
    return (
      <section
        className={s.empty}
        aria-label={artistName ? `Work by ${artistName}` : "Artists’ work"}
      >
        <span>THE COLLECTIVE / WORK INDEX</span>
        <h2>
          {artistName ? (
            "THE WORK."
          ) : (
            <>
              ARTISTS’
              <br />
              WORK.
            </>
          )}
        </h2>
        <p>
          {artistName
            ? `Work by ${artistName} will be published here.`
            : "A space for independent work and collaborations by the collective. Photography, film, design, research, and work across mediums."}
        </p>
        <span className={s.emptyNote}>THE GALLERY IS BEING BUILT.</span>
      </section>
    );
  return (
    <section className={s.gallery} aria-label="Work from the collective">
      <div className={s.galleryTop}>
        <h2>Artists’ work</h2>
        {options.length > 2 && (
          <div className={s.filters} aria-label="Filter work by medium">
            {options.map((option) => (
              <button
                type="button"
                key={option}
                aria-pressed={medium === option}
                onClick={() => setMedium(option)}
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className={s.grid}>
        {shown.map((work) => {
          const artist = artists.find(
            (item) => item.handle === work.artistHandle,
          );
          return (
            <button
              type="button"
              key={work.id}
              className={s.work}
              onClick={() => setSelected(work.id)}
              aria-label={`View ${work.title} by ${artist?.name ?? work.artistHandle}`}
            >
              <div className={s.image}>
                {work.kind === "image" ? (
                  <Image
                    src={work.src}
                    alt={work.alt}
                    fill
                    sizes="(max-width: 750px) 100vw, 48vw"
                    style={{ objectFit: "cover" }}
                  />
                ) : work.poster ? (
                  <Image
                    src={work.poster}
                    alt={work.alt}
                    fill
                    sizes="(max-width: 750px) 100vw, 48vw"
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  <span className={s.filmLabel}>FILM / {work.title}</span>
                )}
                <span className={s.open}>
                  {work.kind === "video" ? "PLAY FILM" : "VIEW WORK"} ↗
                </span>
              </div>
              <span className={s.caption}>
                <strong>{work.title}</strong>
                <span>
                  {artist?.name ?? work.artistHandle} / {work.medium}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <dialog
        ref={dialog}
        className={s.dialog}
        aria-label={active?.title ?? "Artist work"}
        onCancel={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === dialog.current) setSelected(null);
        }}
        data-lenis-prevent
      >
        {active && (
          <>
            <div className={s.dialogTop}>
              <span>
                {active.medium} / {active.year ?? "KHOJJ COLLECTIVE"}
              </span>
              <button type="button" autoFocus onClick={() => setSelected(null)}>
                Close ×
              </button>
            </div>
            <div className={s.largeWork}>
              {active.kind === "video" ? (
                <video
                  ref={player}
                  src={active.src}
                  poster={active.poster}
                  controls
                  playsInline
                  preload="metadata"
                />
              ) : (
                <Image
                  src={active.src}
                  alt={active.alt}
                  width={1600}
                  height={1200}
                  style={{
                    objectFit: "contain",
                    width: "100%",
                    height: "auto",
                    maxHeight: "70svh",
                  }}
                />
              )}
            </div>
            <h3>{active.title}</h3>
            <p className={s.byline}>
              {artists.find((artist) => artist.handle === active.artistHandle)
                ?.name ?? active.artistHandle}
            </p>
            <p>{active.description}</p>
          </>
        )}
      </dialog>
    </section>
  );
}
