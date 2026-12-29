"use client";

import { useState } from "react";
import Link from "@/components/motion/TransitionLink";
import type { Chapter } from "@/lib/content";
import { chapterHref } from "@/lib/project-links";
import { ProjectVisual } from "./ProjectVisual";
import s from "./work.module.css";

export function WorkExplorer({ projects }: { projects: Chapter[] }) {
  const ordered = [...projects].sort(
    (a, b) => Number(b.slug === "elsewhere") - Number(a.slug === "elsewhere"),
  );
  const [active, setActive] = useState(ordered[0].slug);
  const project = ordered.find((item) => item.slug === active) ?? ordered[0];
  return (
    <div className={s.explorer}>
      <Link
        href={chapterHref(project.slug)}
        className={s.preview}
        aria-label={`View ${project.name}`}
      >
        <div key={project.slug} className={s.visual}>
          <ProjectVisual project={project} />
        </div>
        <span className={s.previewLabel}>
          {project.city} /{" "}
          {project.kind === "Inquiry" ? "RESEARCH" : project.kind.toUpperCase()}
          <span>VIEW PROJECT ↗</span>
        </span>
      </Link>
      <div className={s.index}>
        {ordered.map((item, index) => (
          <Link
            href={chapterHref(item.slug)}
            key={item.slug}
            className={active === item.slug ? s.active : ""}
            onMouseEnter={() => setActive(item.slug)}
            onFocus={() => setActive(item.slug)}
          >
            <span className={s.number}>0{index + 1}</span>
            <div>
              <h3>{item.name}</h3>
              <p>
                {item.kind === "Inquiry"
                  ? "Research"
                  : item.kind === "Gathering"
                    ? "Gathering"
                    : "Original"}{" "}
                / {item.city}
              </p>
            </div>
            <span className={s.arrow}>↗</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
