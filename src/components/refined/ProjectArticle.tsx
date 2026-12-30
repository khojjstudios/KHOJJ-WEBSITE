import { PageSchema } from "@/components/Seo";
import { projectSeo, canonicalUrl, organizationId, absoluteUrl } from "@/lib/seo";
import Image from "next/image";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import Link from "@/components/motion/TransitionLink";
import { chapters } from "@/lib/content";
import { chapterHref } from "@/lib/project-links";
import { projectPhotos, projectCovers, projectFilms } from "@/lib/approved-media";
import { ProjectVisual } from "./ProjectVisual";
import { GatheringPhotoStory } from "./GatheringPhotoStory";
import { ProjectEssay } from "./ProjectEssay";
import { LoopingProjectFilm } from "./LoopingProjectFilm";
import s from "./pages.module.css";
export function ProjectArticle({slug}:{slug:string}) {
  const index = chapters.findIndex((project) => project.slug === slug);
  if (index < 0) notFound();
  const project = chapters[index];
  const sectionProjects = chapters.filter(entry => entry.kind === project.kind);
  const next = sectionProjects[sectionProjects.findIndex(entry => entry.slug === slug) + 1];
  const photos = projectPhotos[slug] ?? [];
  const films = projectFilms[slug] ?? [];
  const cover = projectCovers[slug] ?? photos[0];
  const portraitCover = cover && cover.height > cover.width;
  const essay = ["tideline", "broke-meals", "kulam"].includes(slug) && !!cover;
  return (
    <article className={`${s.page} ${essay ? s.essayPage : ""}`}>
      <PageSchema page={projectSeo(project)} entity={{ "@type": "CreativeWork", name: project.name, description: project.summary, url: canonicalUrl(chapterHref(slug)), creator: { "@id": organizationId }, ...(cover ? { image: absoluteUrl(cover.src) } : {}) }} />
      {essay ? <ProjectEssay project={project} /> : <>
      <header className={`${s.heading} ${s.projectHeading}`}>
        <Link href={project.kind === "Gathering" ? "/gatherings" : "/chapters"} className={s.backLink}>
          ← Back to the index
        </Link>
        <p className={s.eyebrow}>
          {project.kind === "Inquiry" ? "RESEARCH" : "CULTURAL EXPERIENCE"} /{" "}
          {project.city.toUpperCase()}
        </p>
        <h1 data-editorial-reveal="rise">{project.name}</h1>
        <div className={s.projectIntro}>
          <p>{project.summary}</p>
          <span>{project.when}</span>
        </div>
      </header>
      <div
        className={`${s.projectHero} ${portraitCover ? s.portraitHero : ""}`}
        style={cover ? { "--cover-aspect": `${cover.width} / ${cover.height}` } as CSSProperties : undefined}
      >
        <ProjectVisual project={project} priority />
      </div>
      <section className={s.projectStory}>
        <dl className={s.facts}>
          {project.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className={s.prose}>
          {project.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
      {photos.length > 0 && (
        <section className={s.photographs} aria-label={`${project.name} documentation`}>
          {photos.map((image) => (
              <figure
                key={image.src}
                className={image.width > image.height ? s.fullPhoto : ""}
              >
                <div style={{ aspectRatio: `${image.width} / ${image.height}` }}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={image.width > image.height ? "90vw" : "(max-width: 700px) 90vw, 45vw"}
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </figure>
            ))}
        </section>
      )}
      {films.length > 0 && (
        <section className={s.projectFilms} aria-label={`${project.name} films`}>
          {films.map((film) => (
            <figure key={film.src}>
              <LoopingProjectFilm film={film} project={project.name} />
            </figure>
          ))}
        </section>
      )}
      </>}
      {project.kind === "Gathering" && <GatheringPhotoStory />}
      {project.list && !essay && (
        <section className={s.projectDetails}>
          <p className={s.eyebrow}>{project.list.title.toUpperCase()}</p>
          <ul className={s.detailList}>
            {project.list.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}
      {next && <Link href={chapterHref(next.slug)} className={s.nextProject}>
        <span className={s.eyebrow}>NEXT PROJECT</span>
        <span>
          {next.name}
          <i>↗</i>
        </span>
      </Link>}
    </article>
  );
}
