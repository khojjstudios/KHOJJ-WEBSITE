import Image from "next/image";
import Link from "@/components/motion/TransitionLink";
import { homepagePhotos } from "@/lib/approved-media";
export function StudioNarrative() {
  const photo = homepagePhotos[0];
  return (<>
    <section className="ed-chapter ed-chapter-one" id="studio-start" tabIndex={-1} aria-labelledby="intro-title">
      <div className="ed-chapter-label"><span>01 / IN SEARCH OF</span><span>A NOMADIC CULTURAL PRACTICE ROOTED IN INDIA</span></div>
      <h1 id="intro-title" data-editorial-reveal="rise">LED BY<br />CURIOSITY.</h1>
      <div className="ed-chapter-copy" data-editorial-reveal="rise"><p>Khojj is an independent cultural studio rooted in India. We explore culture through food, art, space, and storytelling.</p><p>We look at India through its food, histories, communities, landscapes, and everyday practices — questioning the ideas and conventions that shape the way we live.</p><Link href="/about" className="ed-about-link">ABOUT KHOJJ <span aria-hidden="true">↗</span></Link></div>
      <span className="ed-edge-note">TO SEEK. TO QUESTION. TO REIMAGINE.</span>
      <span className="ed-chapter-eye" aria-hidden="true"></span>
    </section>

    <section className="ed-chapter ed-chapter-two" aria-labelledby="experience-title">
      <div className="ed-chapter-label"><span>02 / CULTURE AS PRACTICE</span><span>RESEARCH → EXPERIENCE</span></div>
      <h2 id="experience-title" data-editorial-reveal="rise">CULTURE IS<br />AS MUCH<br /><span>EXPERIENCED</span><br />AS UNDERSTOOD.</h2>
      <div className="ed-chapter-copy" data-editorial-reveal="rise"><p>Research, observations, and ideas can become shared experiences.</p><p>Working with food, art, space, and storytelling, we develop independent and collaborative formats.</p></div>
    </section>



    {photo && <figure className="ed-practice-photo"><div><picture>{photo.mobileSrc && <source media="(max-width: 700px)" srcSet={photo.mobileSrc} />}<Image src={photo.src} alt={photo.alt} fill sizes="100vw" style={{objectFit:"cover",objectPosition:photo.position??"center"}} /></picture></div><figcaption><span>{photo.caption}</span><Link href={photo.href}>{photo.linkLabel} ↗</Link></figcaption></figure>}

    <section className="ed-chapter ed-chapter-three" aria-labelledby="form-title">
      <div className="ed-chapter-label"><span>03 / CULTURE IN PRACTICE</span><a href="#explore">EXPLORE THE PRACTICE ↘</a></div>
      <h2 id="form-title" data-editorial-reveal="rise">THE FORM<br />IS NEVER<br />FIXED.</h2>
      <div className="ed-format-index" data-editorial-reveal="rise"><span>GATHERINGS</span><span>INSTALLATIONS</span><span>SPATIAL EXPERIENCES</span><span>FILMS & OBJECTS</span></div>
      <div className="ed-chapter-copy" data-editorial-reveal="rise"><p>It evolves with what we seek to explore.</p><p>Alongside our independent work, we collaborate with artists, brands, and institutions on projects of shared interest.</p></div>
    </section>

  </>);
}
