"use client";

import { useEffect, useRef, useSyncExternalStore, type PointerEvent, type ReactNode } from "react";
import { useAwaraGuest, type AwaraScene } from "./AwaraGuest";
import { useMotionMode } from "@/components/motion/preferences";
import { MotionControl } from "@/components/motion/MotionControl";
import Link from "@/components/motion/TransitionLink";
import { AwaraWordmark } from "./AwaraWordmark";
import s from "./awara-journey.module.css";

const stops: { id: AwaraScene; label: string; question: string }[] = [
  { id: "welcome", label: "Welcome", question: "Your welcome" },
  { id: "what", label: "Awara", question: "What is Awara?" },
  { id: "why", label: "Why", question: "Why does Awara exist?" },
  { id: "join", label: "Find your way", question: "Be an Awara" },
  { id: "people", label: "Made together", question: "Who’s worked with Khojj?" },
];
const query = "(hover: hover) and (pointer: fine) and (min-width: 801px)";
function subscribe(update: () => void) { const media = matchMedia(query); media.addEventListener("change", update); return () => media.removeEventListener("change", update); }

export function AwaraJourney({ children }: { children: ReactNode }) {
  const { name, scene, walkTo, startAgain } = useAwaraGuest();
  const mode = useMotionMode();
  const fine = useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => false);
  const searching = fine && mode === "full";
  const root = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const index = stops.findIndex(stop => stop.id === scene);
  useEffect(() => {
    if (!name) return;
    const frame = requestAnimationFrame(() => {
      const panel = root.current?.querySelector<HTMLElement>(`[data-scene="${scene}"]`);
      panel?.scrollTo({ top: 0, behavior: "instant" });
      panel?.querySelector<HTMLElement>("[data-awara-focus]")?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [scene, name]);
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!searching || event.pointerType !== "mouse" || !field.current) return;
    const bounds = field.current.getBoundingClientRect();
    field.current.style.setProperty("--look-x", `${event.clientX - bounds.left}px`);
    field.current.style.setProperty("--look-y", `${event.clientY - bounds.top}px`);
    field.current.dataset.pointer = "true";
    field.current.dataset.input = "pointer";
  };

  return <div ref={root} className={s.journey} data-awara-journey data-current-scene={scene} data-motion={mode}>
    <svg className={s.landscape} viewBox="0 0 1200 700" fill="none" preserveAspectRatio="none" aria-hidden="true">
      {[0,1,2,3,4].map(i => <path key={i} d={`M${80-i*25} -30C${-40-i*20} 190 ${1110-i*35} 30 ${1020-i*25} 280S${100-i*25} 370 ${280-i*25} 590 1120 570 1210 740`} />)}
      <path className={s.route} d="M220 100C390 20 440 340 650 280S870 10 1000 120 800 520 990 590" />
    </svg>

    <div className={s.viewport}>
      <section className={`${s.panel} ${s.welcome}`} data-lenis-prevent data-scene="welcome" data-active={scene === "welcome"} aria-hidden={scene !== "welcome"} inert={scene !== "welcome"} aria-labelledby="awara-welcome-title">
        <div ref={field} className={s.searchField} data-searching={searching} data-pointer="false" data-input="pointer" aria-label="Explore Awara with the eye" onPointerMove={move} onPointerLeave={() => { if(field.current) field.current.dataset.pointer = "false"; }} onKeyDown={() => { if(field.current) field.current.dataset.input = "keyboard"; }}>
          <div className={s.welcomeCaption}>
            <span className={s.eyebrow}>THERE YOU ARE.</span>
            <h1 id="awara-welcome-title" data-awara-focus tabIndex={-1} className={s.welcomeTitle}><span className={s.welcomeLead}>Welcome to</span><AwaraWordmark className={s.welcomeWordmark} /><strong className={s.guestName}>{name}.</strong></h1>
            <p>We’re glad you found your way here.<br />Come, let us show you around.</p>
            <button type="button" className={s.begin} onClick={() => walkTo("what")}>COME WITH US <span aria-hidden="true">↗</span></button>
          </div>
          <div className={s.clues} aria-hidden="true"><span>01 ·</span><span>02 ·</span><span>03 ·</span><span>04 ·</span></div>
          <div className={s.destinations}>
            {stops.slice(1).map((stop,i) => <button type="button" key={stop.id} data-place={stop.id} className={s.destination} onClick={() => walkTo(stop.id)}><span>0{i+1} / FOLLOW YOUR CURIOSITY</span><strong>{stop.question}</strong><span aria-hidden="true">↗</span></button>)}
          </div>
          <div className={s.restingEye} aria-hidden="true"><span className={s.eyeGlyph} /></div>
          <div className={s.eyeCursor} aria-hidden="true"><span className={s.eyeGlyph} /></div>
          <p className={s.searchHint}>{searching ? "MOVE THE EYE. SEE WHAT YOU FIND." : "CHOOSE A QUESTION, OR COME WITH US."}</p>
        </div>
      </section>

      <section id="what-is-awara" className={`${s.panel} ${s.story}`} data-lenis-prevent data-scene="what" data-active={scene === "what"} aria-hidden={scene !== "what"} inert={scene !== "what"} aria-labelledby="awara-idea-title">
        <div className={s.chapterLabel}><span>01 / WHAT IS AWARA?</span><span className={s.smallEye} aria-hidden="true" /></div>
        <div className={s.storyGrid}>
          <h2 id="awara-idea-title" data-awara-focus tabIndex={-1} className={s.sceneTitle}><AwaraWordmark className={s.sceneWordmark} /><span>A COLLECTIVE<br />IN THE MAKING.</span></h2>
          <div className={s.storyCopy}>
            <p className={s.aside}>Let’s start here, {name}.</p>
            <p>Awara brings together people who want to experience culture and people who want to help make it.</p>
            <p>Come for a gathering, stay in the conversation, or bring your practice into a shared project. Curiosity is a good place to begin.</p>
            <button type="button" className={s.nextText} onClick={() => walkTo("why")}>LET US TELL YOU WHY <span aria-hidden="true">↗</span></button>
          </div>
        </div>
        <span className={s.marginNote}>NO FIXED MEDIUM. PLENTY TO EXPLORE.</span>
      </section>

      <section id="why-awara" className={`${s.panel} ${s.story}`} data-lenis-prevent data-scene="why" data-active={scene === "why"} aria-hidden={scene !== "why"} inert={scene !== "why"} aria-labelledby="awara-why-title">
        <div className={s.chapterLabel}><span>02 / WHY AWARA EXISTS</span><span className={s.smallEye} aria-hidden="true" /></div>
        <div className={s.storyGrid}>
          <h2 id="awara-why-title" data-awara-focus tabIndex={-1} className={s.sceneTitle}>LET’S CHANGE<br /><span>HOW IT WORKS.</span></h2>
          <div className={s.storyCopy}>
            <p className={s.aside}>Here’s what matters to us, {name}.</p>
            <p>We want to change how the creative industry works, and how culture is experienced.</p>
            <p>That starts with making room for different voices—in the room, around an idea, and in the decisions behind the work.</p>
            <p>We want people to bring ideas as well as join them. Project collaborations begin with a clear brief and an agreement about roles, credit, payment or expenses, and how the work will be used.</p>
            <button type="button" className={s.nextText} onClick={() => walkTo("join")}>THERE’S A PLACE FOR YOU, TOO <span aria-hidden="true">↗</span></button>
          </div>
        </div>
      </section>

      <section id="be-an-awara" className={`${s.panel} ${s.story}`} data-lenis-prevent data-scene="join" data-active={scene === "join"} aria-hidden={scene !== "join"} inert={scene !== "join"} aria-labelledby="awara-join-title">
        <div className={s.chapterLabel}><span>03 / AN OPEN INVITATION</span><span className={s.smallEye} aria-hidden="true" /></div>
        <div className={s.joinIntro}>
          <h2 id="awara-join-title" data-awara-focus tabIndex={-1} className={s.sceneTitle}>BE AN<br /><AwaraWordmark className={s.joinWordmark} /></h2>
          <div className={s.storyCopy}>
            <p className={s.aside}>Find your way in, {name}.</p>
            <p>Come for what moves you. Bring what you’re curious about. There’s more than one way to be part of this.</p>
          </div>
        </div>
        <div className={s.ways}>
          <article><span className={s.eyebrow}>FOR THE SHARED EXPERIENCE.</span><h3>COME ALONG.</h3><p>Gatherings, food, art, and the conversations around them. You don’t need a portfolio or a promise to work to be here.</p><Link href="/gatherings/">EXPLORE GATHERINGS <span aria-hidden="true">↗</span></Link></article>
          <article><span className={s.eyebrow}>FOR SOMETHING WE COULD MAKE.</span><h3>MAKE WITH US.</h3><p>Join a small team around a real project. Open calls share the brief, roles, commitment, and payment or expenses before you apply.</p><Link href="/awara/apply/">SEE OPEN CALLS <span aria-hidden="true">↗</span></Link></article>
        </div>
        <p className={s.sharedPath}>Choose what feels right now. You can move between both.</p>
        <button type="button" className={s.nextText} onClick={() => walkTo("people")}>COME MEET THE PEOPLE BEHIND THE WORK <span aria-hidden="true">↗</span></button>
      </section>

      <section id="people" className={`${s.panel} ${s.people}`} data-lenis-prevent data-scene="people" data-active={scene === "people"} aria-hidden={scene !== "people"} inert={scene !== "people"} aria-labelledby="awara-people-title">
        <div className={s.chapterLabel}><span>04 / THE COLLABORATION ARCHIVE</span><span className={s.smallEye} aria-hidden="true" /></div>
        <div className={s.peopleIntro}>
          <h2 id="awara-people-title" data-awara-focus tabIndex={-1} className={s.sceneTitle}>MADE<br /><span>TOGETHER.</span></h2>
          <div><p className={s.aside}>The people behind the work, {name}.</p><p>People who have worked with Khojj, and the practices they bring. Meet the collaborators and explore the work we’ve shared.</p></div>
        </div>
        <p className={s.peopleScroll}>SCROLL TO MEET THE PEOPLE <span aria-hidden="true">↓</span></p>
        {children}
        <button type="button" className={s.returnInvite} onClick={() => walkTo("join")}>FIND YOUR WAY INTO AWARA <span aria-hidden="true">↗</span></button>
      </section>
    </div>

    <div className={s.hud}>
      <span className={s.hudName}>With you, {name}.</span>
      <nav className={s.steps} aria-label="Your journey through Awara">{stops.map((stop,i)=><button key={stop.id} type="button" aria-label={stop.question} aria-current={scene===stop.id?"step":undefined} onClick={()=>walkTo(stop.id)}><span>0{i}</span><span className={s.stepLabel}>{stop.label}</span></button>)}</nav>
      <div className={s.utilities}><MotionControl className={s.motion} /><button type="button" className={s.changeName} onClick={startAgain}>Change name</button></div>
      <div className={s.arrows}><button type="button" disabled={index===0} onClick={()=>walkTo(stops[index-1].id)} aria-label="Previous part">←</button><button type="button" disabled={index===stops.length-1} onClick={()=>walkTo(stops[index+1].id)} aria-label="Next part">→</button></div>
    </div>
    <span className="sr-only" role="status" aria-live="polite">{name ? stops[index].question : ""}</span>
  </div>;
}
