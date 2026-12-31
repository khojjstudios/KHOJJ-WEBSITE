"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useAwaraGuest } from "./AwaraGuest";
import { useMotionMode } from "@/components/motion/preferences";
import { scrollToY } from "@/components/MotionRoot";
import s from "./awara-journey.module.css";

const stops = [
  { id: "welcome", label: "Hello" },
  { id: "what-is-awara", label: "What is Awara?" },
  { id: "why-awara", label: "Why we’re here" },
  { id: "people", label: "The people" },
];

function Trail({ second = false }: { second?: boolean }) {
  return <svg className={s.trail} viewBox="0 0 600 700" fill="none" aria-hidden="true">
    <path pathLength="100" d={second ? "M510 30C520 190 90 90 140 280S540 360 400 530 70 550 120 690" : "M100 10C60 180 550 90 460 290S70 330 140 480 520 560 470 690"} />
    <path d={second ? "m112 667 8 24 20-14" : "m452 674 18 18 17-20"} />
  </svg>;
}

export function AwaraJourney({ children }: { children: ReactNode }) {
  const { name, introduce, startAgain } = useAwaraGuest();
  const [draft, setDraft] = useState("");
  const [active, setActive] = useState("welcome");
  const root = useRef<HTMLDivElement>(null);
  const mode = useMotionMode();
  const go = (id: string) => {
    const destination = document.getElementById(id);
    if (!destination) return;
    scrollToY(window.scrollY + destination.getBoundingClientRect().top - 72, mode === "reduced");
    destination.focus({ preventScroll: true });
  };
  const enter = (event?: FormEvent<HTMLFormElement>, anonymous = false) => {
    event?.preventDefault();
    introduce(anonymous ? "" : draft);
    requestAnimationFrame(() => go("what-is-awara"));
  };
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-25% 0px -50% 0px", threshold: 0 });
    element.querySelectorAll("[data-awara-stop]").forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  const addressed = name ? `, ${name}` : "";

  return <div ref={root} className={s.journey} data-awara-journey data-motion={mode}>
    <section id="welcome" data-awara-stop className={s.welcome} tabIndex={-1} aria-labelledby="welcome-title">
      <div className={s.welcomeCopy}>
        <span className={s.eyebrow}>YOU FOUND YOUR WAY HERE.</span>
        <h1 id="welcome-title">WELCOME<br />TO <span>AWARA.</span></h1>
        <p>We’re glad you’re here.<br />Let us show you around.</p>
        <span className={s.handwritten} aria-hidden="true">a little curiosity goes a long way ↗</span>
      </div>
      <div className={s.doorway}>
        <span className={s.chapterNumber} aria-hidden="true">00 / HELLO</span>
        {name === null ? <form onSubmit={event => enter(event)} className={s.nameForm}>
          <label htmlFor="awara-first-name">What should we call you?</label>
          <input id="awara-first-name" type="text" autoComplete="given-name" maxLength={40} placeholder="Your first name, if you like" value={draft} onChange={event => setDraft(event.target.value)} aria-describedby="awara-name-note" />
          <button className={s.next} type="submit">LET’S WANDER <span aria-hidden="true">↗</span></button>
          <button className={s.withoutName} type="button" onClick={() => enter(undefined, true)}>Come in without a name ↗</button>
          <p id="awara-name-note" className={s.privacy}>Just for this welcome. Your name isn’t saved or sent anywhere.</p>
        </form> : <div className={s.greeting}>
          <p>Good to have you here{addressed}.</p>
          <button className={s.next} type="button" onClick={() => go("what-is-awara")}>COME ALONG <span aria-hidden="true">↘</span></button>
          <button className={s.withoutName} type="button" onClick={() => { setDraft(name ?? ""); startAgain(); }}>Use a different name</button>
        </div>}
        <span className={s.doorNote}>A LITTLE INTRODUCTION.<br />THEN WE’LL MEET THE PEOPLE.</span>
      </div>
    </section>

    <nav className={s.guide} aria-label="Your walk through Awara">
      <span className={s.guideGreeting}>{name ? `Come along, ${name}.` : "Let’s show you around."}</span>
      <div>{stops.map((stop, index) => <button key={stop.id} type="button" aria-label={`Go to ${stop.label}`} aria-current={active === stop.id ? "step" : undefined} onClick={() => go(stop.id)}><span>0{index}</span><span className={s.stopLabel}>{stop.label}</span></button>)}</div>
    </nav>

    <section id="what-is-awara" data-awara-stop className={s.chapter} data-active={active === "what-is-awara"} tabIndex={-1} aria-labelledby="awara-idea-title">
      <Trail />
      <div className={s.chapterLabel}><span>01 / WHAT IS AWARA?</span><span>A CURIOSITY WE SHARE.</span></div>
      <div className={s.storyGrid}>
        <h2 id="awara-idea-title">PEOPLE WHO<br />FOLLOW THEIR<br /><span>CURIOSITY.</span></h2>
        <div className={s.storyCopy}>
          <p className={s.aside}>{name ? `A little about us, ${name}.` : "A little about us."}</p>
          <p>Awara is a community of artists, makers, and curious minds around Khojj.</p>
          <p>We come from different practices—photography, film, design, and the spaces between them. What brings us together is an openness to ideas, to each other, and to where a conversation might lead.</p>
          <button type="button" className={s.nextText} onClick={() => go("why-awara")}>HERE’S WHY IT EXISTS <span aria-hidden="true">↓</span></button>
        </div>
      </div>
      <span className={s.marginNote}>NO FIXED MEDIUM. PLENTY TO EXPLORE.</span>
    </section>

    <section id="why-awara" data-awara-stop className={`${s.chapter} ${s.why}`} data-active={active === "why-awara"} tabIndex={-1} aria-labelledby="awara-why-title">
      <Trail second />
      <div className={s.chapterLabel}><span>02 / WHY WE’RE HERE</span><span>SOME THINGS BEGIN BETWEEN PEOPLE.</span></div>
      <div className={s.storyGrid}>
        <h2 id="awara-why-title">SOME IDEAS<br />NEED<br /><span>COMPANY.</span></h2>
        <div className={s.storyCopy}>
          <p>Making something often starts on your own. It doesn’t have to stay that way.</p>
          <p>Awara exists to bring different practices into conversation: to share work, find collaborators, and give ideas room to grow through another point of view.</p>
          <p>You might arrive with a finished project, a question, or something you’re still figuring out. Curiosity is a good place to begin.</p>
          <button type="button" className={s.nextText} onClick={() => go("people")}>NOW, LET’S MEET THE PEOPLE <span aria-hidden="true">↘</span></button>
        </div>
      </div>
      <span className={s.marginNote}>BRING WHAT YOU’RE CURIOUS ABOUT.</span>
    </section>

    <section id="people" data-awara-stop className={s.people} tabIndex={-1} aria-labelledby="awara-people-title">
      <div className={s.chapterLabel}><span>03 / THE PEOPLE</span><span>THE FACES BEHIND THE PRACTICE.</span></div>
      <div className={s.peopleIntro}>
        <h2 id="awara-people-title">LET’S MEET<br /><span>EVERYONE.</span></h2>
        <div><p>{name ? `Here we are, ${name}.` : "Here we are."}</p><p>Choose someone who catches your curiosity. Meet the person, follow their practice, and see what they’re working on.</p></div>
      </div>
      {children}
    </section>
  </div>;
}
