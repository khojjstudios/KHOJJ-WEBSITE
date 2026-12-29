import Image from "next/image";
import { projectPhotos, projectCovers } from "@/lib/approved-media";
import type { CSSProperties } from "react";
import type { Chapter } from "@/lib/content";
import s from "./pages.module.css";
export function ProjectVisual({
  project,
  priority = false,
}: {
  project: Chapter;
  priority?: boolean;
}) {
  const photograph = projectCovers[project.slug] ?? projectPhotos[project.slug]?.[0];
  return (
    <div
      className={`${s.projectVisual} ${photograph ? s.photographic : ""}`}
      style={
        {
          "--project-bg": "#252821",
          "--project-ink": "var(--off)",
        } as CSSProperties
      }
    >
      {photograph ? (
        <Image
          src={photograph.src}
          alt={photograph.alt}
          fill
          sizes="(max-width: 700px) 100vw, 80vw"
          preload={priority}
          style={{ objectFit: photograph.fit ?? "cover", objectPosition: photograph.position ?? "center" }}
        />
      ) : (
        <>
          <span
            className={s.projectMark}
            style={{ maskImage: `url(/illustrations/${project.illos[0]}.svg)` }}
            aria-hidden="true"
          />
          <span className={s.projectVisualTitle} aria-hidden="true">
            {project.name}
          </span>
        </>
      )}
    </div>
  );
}
