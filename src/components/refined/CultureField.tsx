import Image from "next/image";
import { practiceAreas } from "@/lib/practice";
import s from "./culture-field.module.css";

export function CultureField({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`${s.field} ${compact ? s.compact : ""}`}
      aria-label="The four parts of Khojj’s practice"
    >
      {practiceAreas.map((area) => (
        <div key={area.id} className={`${s.quarter} ${s[area.id]}`}>
          {area.image ? (
            <Image
              src={area.image.src}
              alt={area.image.alt}
              fill
              sizes="(max-width: 750px) 50vw, 50vw"
              style={{
                objectFit: "cover",
                objectPosition: area.image.position ?? "center",
              }}
            />
          ) : (
            <span
              className={s.object}
              style={{
                maskImage: `url(/illustrations/${area.illustration}.svg)`,
              }}
              aria-hidden="true"
            />
          )}
          <div className={`${s.caption} ${area.image ? s.overPhoto : ""}`}>
            <span>{area.number}</span>
            <h3>{area.name}</h3>
            <p>{area.definition}</p>
          </div>
        </div>
      ))}
      <span className={s.center} aria-hidden="true">
        <span />
      </span>
    </div>
  );
}
