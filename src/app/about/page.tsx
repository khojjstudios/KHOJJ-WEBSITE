import { Fragment } from "react";
import { StudioFieldwork } from "@/components/refined/PokkaliFieldwork";
import type { Metadata } from "next";
import Link from "@/components/motion/TransitionLink";
import s from "@/components/refined/pages.module.css";
import a from "./about.module.css";
import { studioPurpose } from "@/lib/studio";

export const metadata: Metadata = {
  title: "About Khojj",
  description:
    "What Khojj does and why: an independent cultural studio rooted in India, turning research into experiences through food, art, space and storytelling.",
};

const sections = [
  {
    id: "what-we-do",
    label: "01 / WHAT WE DO",
    title: "Culture takes many forms.",
    paragraphs: [
      "Khojj is an independent, nomadic cultural studio rooted in India. We explore culture through food, art, space, and storytelling, creating ways for people to encounter an idea together.",
      "We develop our own projects and collaborate with artists, brands, and institutions. The work might become a shared meal, a gathering, a spatial experience, a film, or an object. The question we are exploring shapes the form it takes.",
      "Research, curation, creative direction, and production connect these different parts of our practice. We follow an idea from its first question through to the details of how people experience it.",
    ],
  },
  {
    id: "why-we-do-it",
    label: "02 / WHY WE DO IT",
    title: "A reason to look closer.",
    paragraphs: [
      "Khojj means search. We are curious about the histories and relationships held in everyday things: what we eat, how we gather, the places we inhabit, and the stories we inherit.",
      "We look at India through its food, histories, communities, landscapes, and everyday practices. Following these connections gives us a way to question familiar ideas and discover other ways of seeing them.",
      "We believe culture is as much experienced as understood. A taste, a space, or a conversation can make an idea personal. We create room for that encounter, inviting people to bring their own memories, interpretations, and questions to the experience.",
    ],
  },
  {
    id: "how-we-work",
    label: "03 / HOW WE WORK",
    title: "From research to experience.",
    paragraphs: [
      "We begin with a question, a place, a story, or a material. Research and conversation help us understand its context; experimentation helps us find a form for it. Food, visual language, objects, and the setting work together to carry the idea.",
      "Tideline explored movement, labour, trade, waiting, and time through a shared meal. With Francis Itty Cora, tasted, we translated the world of a book into a living experience through food, space, and conversation. Each project asks for its own approach.",
      "The practice grows through collaboration across disciplines. Our original projects, cultural gatherings, research, and artist collective are connected ways of exploring the same curiosity. We bring that approach to independent work and projects made with partners.",
    ],
  },
  {
    id: "how-we-began",
    label: "04 / HOW WE BEGAN",
    title: "Built within constraint.",
    paragraphs: [
      "We built Khojj as a fully bootstrapped company, moving cities and working with what we had. That experience continues to shape the way we make things: the resources, people, and spaces available become part of the creative process.",
      "Broke Meals gives that approach a name: constraint as a creative medium. Limits can shape how we cook, collaborate, and bring people together. Building within them keeps us questioning the format and finding possibilities in what is already around us.",
    ],
  },
];

export default function AboutKhojj() {
  return (
    <div className={s.page}>
      <header className={s.heading}>
        <p className={s.eyebrow}>KHOJJ / ABOUT US</p>
        <h1 data-editorial-reveal="rise">
          WHAT IS
          <br />
          <em>KHOJJ?</em>
        </h1>
        <p>
          Independent. Nomadic. Born in India.
          <br />
          Led by curiosity. No fixed medium.
        </p>
      </header>
      <div className={a.story}>
        {sections.map((section) => (
          <Fragment key={section.id}>
            <section
              className={`${s.studioOverview} ${a.section}`}
              aria-labelledby={section.id}
            >
              <p className={s.eyebrow}>{section.label}</p>
              <div>
                <h2 id={section.id} data-editorial-reveal="rise">
                  {section.title}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
            {section.id === "how-we-work" && <StudioFieldwork />}
          </Fragment>
        ))}
      </div>
      <nav className={a.links} aria-label="Explore Khojj">
        <Link href="/practice" className={s.textLink}>
          Explore the practice<span aria-hidden="true">↗</span>
        </Link>
        <Link href="/artists" className={s.textLink}>
          Meet the collective<span aria-hidden="true">↗</span>
        </Link>
        <Link href="/contact" className={s.textLink}>
          Talk to us<span aria-hidden="true">↗</span>
        </Link>
      </nav>
      <section className={s.studioPosition}>
        <span className={s.eyebrow}>RESEARCH. MAKE. GATHER.</span>
        <p>{studioPurpose}</p>
      </section>
    </div>
  );
}
