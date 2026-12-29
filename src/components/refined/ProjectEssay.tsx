import Image from "next/image";
import Link from "@/components/motion/TransitionLink";
import type { Chapter } from "@/lib/content";
import { projectCovers, projectFilms, projectPhotos, type ApprovedPhoto } from "@/lib/approved-media";
import { LoopingProjectFilm } from "./LoopingProjectFilm";
import e from "./project-essay.module.css";

function Photo({ photo, wide = false }: { photo: ApprovedPhoto; wide?: boolean }) {
  return (
    <figure className={e.photo}>
      <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
        sizes={wide ? "100vw" : "(max-width: 700px) 100vw, 50vw"} />
    </figure>
  );
}

export function ProjectEssay({ project }: { project: Chapter }) {
  const photos = projectPhotos[project.slug] ?? [];
  const films = projectFilms[project.slug] ?? [];
  const isTideline = project.slug === "tideline";
  const cover = projectCovers[project.slug];
  const hero = cover;
  if (!hero || !cover) return null;
  if (!isTideline) return (
    <div className={e.essay}>
      <header className={e.posterOpening}>
        <figure className={e.photo}>
          <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height}
            sizes="(max-width: 700px) 100vw, 50vw" preload />
        </figure>
        <div className={e.copy}>
          <Link href="/chapters" className={e.inlineBack}>← Back to Originals</Link>
          <h1 className={e.label}>{project.name}</h1>
          <h2>{project.slug === "broke-meals" ? "Constraint as a creative medium." : "The book, brought to life."}</h2>
          {project.body.map(paragraph => <p className={e.supporting} key={paragraph}>{paragraph}</p>)}
        </div>
      </header>
      {films[0] && <figure className={e.film}><LoopingProjectFilm film={films[0]} project={project.name} /></figure>}
    </div>
  );
  return (
    <div className={e.essay}>
      <header className={e.hero}>
        <Image src={hero.src} alt={hero.alt} fill sizes="100vw" preload
          style={{ objectFit: "cover", objectPosition: isTideline ? "center 62%" : "center" }} />
        <div className={e.shade} />
        <Link href="/chapters" className={e.back}>← Back to Originals</Link>
        <div className={e.heroContent}>
          <p className={e.label}>{project.number} / {project.city} / {project.when}</p>
          <div className={e.heroTitle}><h1>{project.name}</h1><p>{project.summary}</p></div>
          <dl className={e.facts}>
            {project.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
      </header>

        <div className={e.sequence} aria-label="Tideline project story">
          <section className={e.split}>
            <Photo photo={photos[0]} />
            <div className={e.copy}><p className={e.label}>Tideline / Kochi</p><p>{project.body[0]}</p></div>
          </section>
          <div className={e.pair}><Photo photo={photos[1]} /><Photo photo={photos[2]} /></div>
          <section className={e.split}>
            <div className={e.copy}><p className={e.label}>A menu kept secret.</p><p>{project.body[1]}</p></div>
            <Photo photo={photos[3]} />
          </section>
          <Photo photo={photos[4]} wide />
          <div className={e.pair}><Photo photo={photos[5]} /><Photo photo={photos[6]} /></div>
          <section className={e.split}>
            <Photo photo={photos[8]} />
            <div className={e.copy}>
              <p className={e.label}>From table to paper.</p>
              <p>{project.body[2]}</p>
            </div>
          </section>
          <Photo photo={photos[7]} wide />
        </div>
    </div>
  );
}
