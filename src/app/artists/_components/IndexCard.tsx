import Link from "next/link";
import { chapterLine, instagram, type Exhibit } from "../_data";
import s from "../artists.module.css";

// A ruled index card: the wall label, written by hand.
// Name in the display face, the bio in short hand-broken lines on the
// rules, numbered notes, and an ink blot (the brush k or the eye) stamped on.
type Props = { e: Exhibit; edition: number; big?: boolean; as?: "h2" | "h3"; id?: string };

export function IndexCard({ e, edition, big, as: H = "h3", id }: Props) {
  return (
    <div className={`${s.card} ${big ? s.cardBig : ""}`}>
      <div className={s.cardTop}>
        <span>{e.number}</span>
        <span>{e.chapter}</span>
      </div>
      <span className={`${s.blot} ${e.blot === "eye" ? s.blotEye : s.blotK}`} aria-hidden />
      <H className={s.cardName} id={id}>{e.name}</H>
      <p className={s.cardRole}>{e.role}</p>
      <p className={s.cardBio}>
        {e.lines.map((l, i) => (
          <span key={i}>{l}</span>
        ))}
      </p>
      <dl className={s.notes}>
        <div>
          <dt>01</dt>
          <dd><span>Collaborated on</span>{e.chapterSlug ? <Link href={`/chapters/${e.chapterSlug}`}>{chapterLine(e)} →</Link> : chapterLine(e)}</dd>
        </div>
        <div>
          <dt>02</dt>
          <dd><span>On the wall</span><em>{e.work}</em>, ed. {edition}/∞. {e.medium}.</dd>
        </div>
        <div>
          <dt>03</dt>
          <dd><span>Collection of</span><a href={instagram(e.handle)} target="_blank" rel="noreferrer">@{e.handle} ↗</a></dd>
        </div>
      </dl>
      <p className={s.cardFoot}>A portrait drawn by code from the name and number, until {e.name}’s own work hangs here.</p>
    </div>
  );
}
