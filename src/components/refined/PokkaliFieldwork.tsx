import Image from "next/image";
import Link from "@/components/motion/TransitionLink";
import type { ApprovedPhoto } from "@/lib/approved-media";
import { pokkaliPhotos } from "@/lib/pokkali-media";
import s from "./fieldwork.module.css";

export function FieldworkFigure({ photo, caption, priority = false }: {
  photo: ApprovedPhoto;
  caption: string;
  priority?: boolean;
}) {
  return <figure className={s.figure}>
    <picture>
      {photo.mobileSrc && <source media="(max-width: 700px)" srcSet={photo.mobileSrc} />}
      <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
        sizes="(max-width: 700px) 90vw, 80vw" priority={priority} />
    </picture>
    <figcaption>{caption}</figcaption>
  </figure>;
}

export function PokkaliOpening() {
  return <div className={s.opening}>
    <FieldworkFigure photo={pokkaliPhotos.farmers} caption="POKKALI RICE / PEOPLE & PLACE" />
  </div>;
}

export function PokkaliAtWork() {
  return <section className={s.pair} aria-label="Working in the Pokkali fields">
    <FieldworkFigure photo={pokkaliPhotos["farmer-portrait"]} caption="IN THE FIELD / POKKALI RICE" />
    <FieldworkFigure photo={pokkaliPhotos["rice-in-hand"]} caption="A CLOSER LOOK / RICE IN HAND" />
  </section>;
}

export function PokkaliEveryday() {
  return <div className={s.everyday}>
    <FieldworkFigure photo={pokkaliPhotos["baskets-and-tools"]} caption="FROM THE SAME DOCUMENTATION / BASKETS, TOOLS & EVERYDAY SPACES" />
  </div>;
}

export function StudioFieldwork() {
  return <figure className={s.studio}>
    <picture>
      <source media="(max-width: 700px)" srcSet={pokkaliPhotos["two-farmers"].mobileSrc} />
      <Image src={pokkaliPhotos["two-farmers"].src} alt={pokkaliPhotos["two-farmers"].alt}
        width={pokkaliPhotos["two-farmers"].width} height={pokkaliPhotos["two-farmers"].height}
        sizes="(max-width: 700px) 90vw, 50vw" />
    </picture>
    <figcaption>
      <span className="ed-label">FROM THE FIELD / POKKALI RICE</span>
      <p>People, place, and the knowledge around our food.</p>
      <Link href="/research/pokkali-rice" className="ed-back">FOLLOW THE INQUIRY <span aria-hidden="true">↗</span></Link>
    </figcaption>
  </figure>;
}
