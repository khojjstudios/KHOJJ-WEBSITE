"use client";

import Image from "next/image";
import { practiceAreas } from "@/lib/practice";
import { useEffect, useRef, useState } from "react";
import Link from "./TransitionLink";
import { useMotionMode } from "./preferences";
import { observeScrollScene, clamp } from "./scroll-scene";
import { scrollToY } from "@/components/MotionRoot";
import s from "./practice-sequence.module.css";

const scenes = practiceAreas.map((area) => ({
  ...area,
  theme: area.id,
  art: area.illustration,
  title:
    area.name === "Collective" ? (
      <>
        The
        <br />
        Collective.
      </>
    ) : (
      <>{area.name}.</>
    ),
  copy: area.description,
}));

export function PracticeSequence() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const panels = useRef<(HTMLElement | null)[]>([]);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const mode = useMotionMode();
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    return observeScrollScene(element, (p) => {
      const full = mode === "full" && window.innerHeight >= 650;
      element.dataset.layout = full ? "pinned" : "stacked";
      // Brief holds at either end let each composition settle before it travels.
      const position = clamp((p - 0.035) / 0.93) * 3;
      if (track.current)
        track.current.style.transform = full
          ? `translate3d(${-position * 25}%,0,0)`
          : "none";
      if (progress.current) progress.current.style.transform = `scaleX(${p})`;
      const next = Math.min(3, Math.round(position));
      panels.current.forEach((panel, index) => {
        if (!panel) return;
        panel.inert = full && index !== next;
        panel.setAttribute("aria-hidden", String(full && index !== next));
        const proximity = 1 - Math.min(1, Math.abs(position - index));
        panel.style.setProperty(
          "--scene-image-scale",
          String(full ? 1.09 - proximity * 0.09 : 1),
        );
        panel.style.setProperty(
          "--scene-copy-y",
          `${full ? (1 - proximity) * 55 : 0}px`,
        );
        panel.style.setProperty(
          "--scene-copy-opacity",
          String(full ? 0.35 + proximity * 0.65 : 1),
        );
      });
      if (activeRef.current !== next) {
        activeRef.current = next;
        setActive(next);
      }
      element.dataset.progress = p.toFixed(3);
    });
  }, [mode]);
  const select = (index: number) => {
    const element = root.current;
    if (!element) return;
    if (mode === "reduced") {
      panels.current[index]?.scrollIntoView({
        behavior: "instant",
        block: "start",
      });
      return;
    }
    const length = element.offsetHeight - window.innerHeight;
    const p = index === 0 ? 0 : index === 3 ? 1 : 0.035 + (index / 3) * 0.93;
    scrollToY(
      window.scrollY + element.getBoundingClientRect().top + p * length,
    );
  };
  return (
    <section
      ref={root}
      id="practice"
      data-motion={mode}
      className={s.sequence}
      aria-label="Explore the four forms of Khojj’s practice"
    >
      <div className={s.stage}>
        <div className={s.topline}>
          <span>01 / ONE PRACTICE. MANY FORMS.</span>
          <a href="#the-work">SKIP TO THE WORK ↘</a>
        </div>
        <div ref={track} className={s.track}>
          {scenes.map((scene, index) => (
            <article
              ref={(element) => {
                panels.current[index] = element;
              }}
              key={scene.name}
              className={`${s.panel} ${s[scene.theme]}`}
            >
              {scene.image ? (
                <div className={s.image}>
                  <Image
                    src={scene.image.src}
                    alt={scene.image.alt}
                    fill
                    sizes="100vw"
                    style={{
                      objectFit: "cover",
                      objectPosition: scene.image.position ?? "center",
                    }}
                  />
                </div>
              ) : (
                <div
                  className={s.illustration}
                  style={{ maskImage: `url(/illustrations/${scene.art}.svg)` }}
                  aria-hidden="true"
                />
              )}
              <span className={s.sceneNumber} aria-hidden="true">
                0{index + 1}
              </span>
              <div className={s.copy}>
                <span className={s.kicker}>
                  {scene.number} / {scene.definition.toUpperCase()}
                </span>
                <h2>{scene.title}</h2>
                <div className={s.note}>
                  <p>{scene.copy}</p>
                  <Link href={scene.href}>
                    {scene.link}
                    <span>↗</span>
                  </Link>
                </div>
              </div>
              <span className={s.detail}>{scene.detail}</span>
            </article>
          ))}
        </div>
        <div className={s.bottomline}>
          <nav aria-label="Choose a practice scene">
            {scenes.map((scene, index) => (
              <button
                type="button"
                key={scene.name}
                aria-current={active === index ? "step" : undefined}
                onClick={() => select(index)}
              >
                <span>0{index + 1}</span>
                {scene.name}
              </button>
            ))}
          </nav>
          <span className={s.keepScrolling} aria-hidden="true">
            KEEP SCROLLING <span>↓</span>
          </span>
        </div>
        <div className={s.progress} aria-hidden="true">
          <span ref={progress} />
        </div>
      </div>
    </section>
  );
}
