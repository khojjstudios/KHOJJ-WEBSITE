import Link from "next/link";
import type { Chapter } from "@/lib/content";
import { Illo, pickIllos } from "./Illo";
import { Stamp } from "./Bits";

import { chapterHref } from "@/lib/project-links";
export { chapterHref } from "@/lib/project-links";

/** A chapter as a gig poster, in its own skin. */
export function Poster({ c, r = 0 }: { c: Chapter; r?: number }) {
  const [a, b] = pickIllos(c.illos, 2);
  const num = c.number.match(/\/\/(\d{3})/)?.[1];
  return (
    <Link
      href={chapterHref(c.slug)}
      className="poster"
      data-reveal=""
      data-cursor="open"
      style={
        {
          "--skin": c.field ?? c.skin,
          "--skin-ink": c.fieldInk ?? c.skinInk,
          "--accent": c.illo,
          "--r": `${r}deg`,
          viewTransitionName: `ch-${c.slug}`,
        } as React.CSSProperties
      }
    >
      {num && (
        <span className="pnum-big" aria-hidden>
          {num}
        </span>
      )}
      {a && <Illo name={a} className="pillo" />}
      {b && <Illo name={b} className="pillo2" />}
      <div className="ptop label">
        <span>{c.number}</span>
        <span>{c.kind}</span>
      </div>
      <div>
        <h2 className="pname">{c.name}</h2>
        <p className="pq">{c.question}</p>
      </div>
      <div className="pfoot label-s">
        <span>{c.city}</span>
        <span>{c.when}</span>
      </div>
      <Stamp
        text={`${c.sticker} · ${c.city} · `}
        size={104}
        fill={c.accent}
        color={c.accentInk}
      >
        <span className="eye-mask" />
      </Stamp>
    </Link>
  );
}
