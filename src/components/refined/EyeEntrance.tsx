"use client";

import { useEffect, useRef } from "react";
import { AtlasPrelude } from "./AtlasDrawing";
import { MotionControl } from "@/components/motion/MotionControl";
import { useMotionMode } from "@/components/motion/preferences";
import { observeScrollScene, smooth } from "@/components/motion/scroll-scene";
import { scrollToY } from "@/components/MotionRoot";
import s from "./entrance.module.css";

export function EyeEntrance() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const mode = useMotionMode();
  useEffect(() => {
    const element = root.current,
      visual = stage.current;
    if (!element || !visual) return;
    const stop = observeScrollScene(element, (p, rect) => {
      const full = mode === "full";
      const opening = smooth(0.1, 0.48, p);
      visual.style.setProperty(
        "--eye-scale",
        String(1 + Math.pow(opening, 1.5) * 19),
      );
      visual.style.setProperty(
        "--eye-opacity",
        String(1 - smooth(0.28, 0.45, p)),
      );
      visual.style.setProperty("--iris-w", `${Math.pow(opening, 0.8) * 88}%`);
      visual.style.setProperty("--iris-h", `${Math.pow(opening, 1.55) * 86}%`);
      visual.style.setProperty("--portal-scale", String(1.2 - opening * 0.2));
      visual.style.setProperty(
        "--question-opacity",
        String(smooth(0.06, 0.17, p) * (1 - smooth(0.23, 0.34, p))),
      );
      visual.style.setProperty(
        "--question-y",
        `${(1 - smooth(0.06, 0.23, p)) * 30 - smooth(0.23, 0.35, p) * 30}px`,
      );
      visual.style.setProperty(
        "--curtain-y",
        `${(1 - smooth(0.88, 1, p)) * 100}%`,
      );
      visual.style.setProperty("--intro-progress", `${p * 100}%`);
      element.dataset.progress = p.toFixed(3);
      if (counter.current)
        counter.current.textContent = String(Math.round(p * 100)).padStart(
          2,
          "0",
        );
      document.documentElement.classList.toggle(
        "eye-active",
        rect.bottom > window.innerHeight * 0.9 &&
          (full ? p < 0.99 : rect.top > -window.innerHeight * 0.65),
      );
    });
    return () => {
      stop();
      document.documentElement.classList.remove("eye-active");
    };
  }, [mode]);
  const enter = () => {
    const element = root.current;
    if (!element) return;
    scrollToY(
      window.scrollY + element.getBoundingClientRect().bottom,
      mode === "reduced",
    );
    document.getElementById("studio-start")?.focus({ preventScroll: true });
  };
  return (
    <section
      ref={root}
      className={s.journey}
      data-eye-intro
      data-motion={mode}
      aria-label="Enter Khojj through the eye"
    >
      <div ref={stage} className={s.stage}>
        <div className={s.portalAperture} aria-hidden="true">
          <div className={s.portal}>
            <AtlasPrelude />
          </div>
        </div>
        <div className={s.topline} role="img" aria-label="Khojj across languages">
          <div className={s.nameTicker}>
            <div className={s.nameTrack} aria-hidden="true">
              {[0, 1].map((copy) => (
                <div className={s.nameGroup} key={copy}>
                  <span lang="en">KHOJJ</span><i>·</i>
                  <span lang="hi">खोज</span><i>·</i>
                  <span lang="ml">ഖോജ്</span><i>·</i>
                  <span lang="bn">খোঁজ</span><i>·</i>
                  <bdi lang="ur" dir="rtl">کھوج</bdi><i>·</i>
                  <span lang="pa">ਖੋਜ</span><i>·</i>
                  <span lang="gu">ખોજ</span><i>·</i>
                  <span lang="ta">கோஜ்</span><i>·</i>
                </div>
              ))}
            </div>
          </div>
        </div>
        <button
          type="button"
          className={s.eyeButton}
          onClick={enter}
          aria-label="Enter Khojj"
        >
          <span className={s.eye} aria-hidden="true" />
        </button>
        <div className={s.question}>
          <p>
            What are you
            <br />
            <span>curious about?</span>
          </p>
        </div>
        <div className={s.curtain} aria-hidden="true" />
        <div className={s.bottomline}>
          <button type="button" onClick={enter} className={s.scrollPrompt}>
            SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
          </button>
          <MotionControl className={s.motionControl} />
          <span className={s.counter} aria-hidden="true">
            <span ref={counter}>00</span> / 100
          </span>
        </div>
        <div className={s.progress} aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
