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
  const eye = useRef<HTMLSpanElement>(null);
  const mode = useMotionMode();
  useEffect(() => {
    const element = root.current,
      visual = stage.current;
    if (!element || !visual) return;
    const target = visual.querySelector<HTMLElement>("[data-intro-eye-target]");
    const mark = eye.current;
    if (!target || !mark) return;
    const measure = () => {
      const targetStyle = getComputedStyle(target);
      return {
        width: visual.clientWidth,
        height: visual.clientHeight,
        x: parseFloat(targetStyle.left) / visual.clientWidth * 100,
        y: parseFloat(targetStyle.top) / visual.clientHeight * 100,
        scale: parseFloat(targetStyle.width) / mark.offsetWidth,
      };
    };
    let geometry = measure();
    const stop = observeScrollScene(element, (p, rect) => {
      if (geometry.width !== visual.clientWidth || geometry.height !== visual.clientHeight) geometry = measure();
      const full = mode === "full";
      const travel = full ? smooth(0.08, 0.42, p) : 1;
      const opening = full ? smooth(0.1, 0.43, p) : 1;
      const arc = Math.sin(travel * Math.PI);
      const departure = full ? smooth(0.86, 1, p) : 0;
      const title = full ? smooth(0.25, 0.42, p) : 1;
      const note = full ? smooth(0.39, 0.49, p) : 1;
      visual.style.setProperty("--stage-paper", `${smooth(0.32, 0.43, full ? p : 1) * 100}%`);
      visual.style.setProperty("--eye-x", `${50 + (geometry.x - 50) * travel}%`);
      visual.style.setProperty("--eye-y", `${48 + (geometry.y - 48) * travel - arc * 8 - departure * 5}%`);
      visual.style.setProperty("--eye-scale", String((1 + (geometry.scale - 1) * travel) * (1 + arc * 0.75)));
      visual.style.setProperty("--eye-turn", `${-arc * 9}deg`);
      visual.style.setProperty("--iris-w", `${opening * 115}%`);
      visual.style.setProperty("--iris-h", `${Math.pow(opening, 1.6) * 115}%`);
      visual.style.setProperty("--portal-scale", String(1.08 - smooth(0.13, 0.42, full ? p : 1) * 0.08));
      visual.style.setProperty("--scene-y", `${-departure * 5}%`);
      visual.style.setProperty("--title-opacity", String(title));
      visual.style.setProperty("--title-y", `${(1 - title) * 42}px`);
      visual.style.setProperty("--note-opacity", String(note));
      visual.style.setProperty("--note-y", `${(1 - note) * 22}px`);
      visual.style.setProperty("--atlas-opacity", String(0.35 + title * 0.65));
      visual.style.setProperty("--question-opacity", String(full ? smooth(0.015, 0.07, p) * (1 - smooth(0.13, 0.22, p)) : 0));
      visual.style.setProperty("--question-y", `${-smooth(0.12, 0.23, p) * 22}px`);
      visual.style.setProperty("--intro-progress", `${p * 100}%`);
      element.dataset.progress = p.toFixed(3);
      element.dataset.phase = p < 0.42 && full ? "arriving" : p < 0.86 || !full ? "reading" : "continuing";
      if (counter.current) counter.current.textContent = String(Math.round(p * 100)).padStart(2, "0");
      document.documentElement.classList.toggle("eye-active", rect.bottom > window.innerHeight * 0.9 && (full ? p < 0.99 : rect.top > -window.innerHeight * 0.65));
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
        <div className={s.portalAperture}>
          <div className={s.portal}>
            <AtlasPrelude showEye={false} />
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
          <span ref={eye} className={s.eye} aria-hidden="true" />
        </button>
        <div className={s.question}>
          <p>
            What are you
            <br />
            <span>curious about?</span>
          </p>
        </div>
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
