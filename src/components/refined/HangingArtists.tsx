"use client";
import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "@/components/motion/TransitionLink";
import { useMotionMode } from "@/components/motion/preferences";
import { artists } from "@/lib/content";
import { collectivePortraits } from "@/lib/collective-portraits";
import { AwaraWordmark } from "./AwaraWordmark";
import s from "./hanging-artists.module.css";
const drops = [72, 126, 50, 96, 61];
const tilts = [-3, 2.5, -1.5, 2, -2.5];
const passColors = ["#dcff48", "#bfc1fa", "#f0bd9f", "#a3c9e0", "#e9e7d9"];
const rows = Array.from({ length: Math.ceil(artists.length / 3) }, (_, index) => artists.slice(index * 3, index * 3 + 3));
export function HangingArtists({ club = false }: { club?: boolean }) {
  const mode = useMotionMode();
  return (
    <section
      className={`${s.wall}${club ? ` ${s.club}` : ""}`}
      aria-label="Meet the artists"
      data-motion={mode}
    >
      <div className={s.wallNote}>
        <span className={s.wallBrand}><AwaraWordmark compact /> / KHOJJ</span>
        <span>CHOOSE AN ARTIST TO LOOK CLOSER ↘</span>
      </div>
      <div className={s.rows}>
        {rows.map((row, rowIndex) => (
          <div className={s.row} data-count={row.length} key={rowIndex}>
            {row.map((artist, index) => {
              const number = rowIndex * 3 + index;
              const portrait = collectivePortraits[artist.handle];
              return (
                <div
                  className={s.hanger}
                  key={artist.handle}
                  style={
                    {
                      "--drop": `${drops[number % drops.length]}px`,
                      "--tilt": `${tilts[number % tilts.length]}deg`,
                      "--pass-color": passColors[number % passColors.length],
                    } as CSSProperties
                  }
                >
                  <span className={s.thread} aria-hidden="true" />
                  <Link
                    href={`/awara/people/${artist.handle}/`}
                    className={s.card}
                    aria-label={`Meet ${artist.name}`}
                  >
                    <span className={s.clip} aria-hidden="true" />
                    <div className={s.portrait}>
                      {portrait ? (
                        <Image
                          src={portrait.src}
                          alt={portrait.alt}
                          fill
                          sizes="(max-width: 650px) 85vw, (max-width: 1000px) 42vw, 28vw"
                          style={{
                            objectFit: "cover",
                            objectPosition: portrait.position ?? "center",
                          }}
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
                          <span className={s.portraitLabel}>
                            <AwaraWordmark compact />
                          </span>
                        </>
                      )}
                    </div>
                    <div className={s.caption}>
                      <span className={s.number}>
                        ARTIST / {String(number + 1).padStart(2, "0")}
                      </span>
                      <h2>{artist.name}</h2>
                      <div>
                        <p>{artist.role ?? "Worked with Khojj"}</p>
                        <span className={s.arrow} aria-hidden="true">
                          ↗
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
