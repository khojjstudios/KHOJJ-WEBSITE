import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { palettes } from "@/lib/palettes";
import s from "./study.module.css";
export const metadata: Metadata = {
  title: "Colour directions",
  robots: { index: false, follow: false },
  description: "Three colour directions to compare for Khojj.",
};
export default function ColourStudy() {
  return (
    <div className={s.page}>
      <header>
        <span>KHOJJ / COLOUR STUDY</span>
        <h1>
          THREE
          <br />
          DIRECTIONS.
        </h1>
        <p>
          The type, photography, and movement do the heavy lifting. These
          palettes give them a clear point of view.
        </p>
      </header>
      <div className={s.options}>
        {palettes.map((palette, index) => (
          <article
            key={palette.id}
            style={
              {
                "--sample-primary": palette.primary,
                "--sample-paper": palette.paper,
                "--sample-ink": palette.ink,
                "--sample-spark": palette.spark,
              } as CSSProperties
            }
          >
            <div className={s.poster}>
              <div>
                <span>
                  0{index + 1} / {palette.name.toUpperCase()}
                </span>
                {palette.recommended && <strong>OUR PICK</strong>}
              </div>
              <h2>KHOJJ</h2>
              <p>
                A CULTURAL
                <br />
                PRACTICE.
              </p>
              <div className={s.posterBottom}>
                <span>
                  RESEARCH / ORIGINALS
                  <br />
                  GATHERINGS / COLLECTIVE
                </span>
                <span className={s.eye} />
              </div>
            </div>
            <div className={s.swatches}>
              {[
                { name: "Primary", hex: palette.primary },
                { name: "Ink", hex: palette.ink },
                { name: "Paper", hex: palette.paper },
                { name: "Accent", hex: palette.spark },
              ].map((swatch) => (
                <div key={swatch.name}>
                  <span style={{ background: swatch.hex }} />
                  <strong>{swatch.name}</strong>
                  <span>{swatch.hex}</span>
                </div>
              ))}
            </div>
            <div className={s.description}>
              <h3>{palette.name}</h3>
              <p>{palette.description}</p>
              <a href={`/?palette=${palette.id}#studio-start`}>
                Preview this palette on the site <span>↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className={s.note}>
        Use one primary colour, ink, and paper as the foundation. Keep the
        bright accent for small details; let the artists’ images bring their own
        colours.
      </p>
    </div>
  );
}
