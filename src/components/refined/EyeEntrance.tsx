"use client";

import { useEffect, useId, useRef } from "react";
import { AtlasPrelude } from "./AtlasDrawing";
import { MotionControl } from "@/components/motion/MotionControl";
import { useMotionMode } from "@/components/motion/preferences";
import { observeScrollScene, smooth } from "@/components/motion/scroll-scene";
import { scrollToY } from "@/components/MotionRoot";
import s from "./entrance.module.css";

// Uneven iris rim traced by eye from the Khojj mark, in a 200-unit square.
// One uniform scale preserves its character instead of stretching it into an oval.
const irisOutline = `M -27 -91 L -13 -95 -3 -93 8 -98 18 -94 29 -95
  37 -88 49 -89 57 -80 63 -81 69 -70 78 -66 77 -56 84 -48
  82 -35 88 -27 85 -15 90 -6 86 5 89 15 82 28 83 36
  76 43 78 50 68 60 65 71 56 74 48 84 36 85 28 92
  17 90 8 97 -3 94 -14 96 -24 89 -33 91 -39 83 -48 81
  -52 72 -63 67 -63 57 -72 52 -69 39 -78 32 -75 20 -81 12
  -76 2 -81 -10 -75 -18 -78 -30 -69 -38 -70 -48 -61 -54
  -59 -65 -47 -68 -45 -78 -34 -80 Z`;

export function EyeEntrance() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const iris = useRef<SVGPathElement>(null);
  const irisId = `khojj-iris-${useId().replaceAll(":", "")}`;
  const mode = useMotionMode();
  useEffect(() => {
    const element = root.current,
      visual = stage.current;
    if (!element || !visual) return;
    const stop = observeScrollScene(element, (p, rect) => {
      const full = mode === "full";
      const opening = smooth(0.1, 0.48, p);
      const eyeScale = 1 + Math.pow(opening, 1.5) * 19;
      visual.style.setProperty(
        "--eye-scale",
        String(eyeScale),
      );
      visual.style.setProperty(
        "--eye-opacity",
        String(1 - smooth(0.28, 0.45, p)),
      );
      const width = rect.width;
      const height = window.innerHeight;
      const smallEye = width <= 750;
      const irisRadius = smallEye ? 17 : 21;
      // Start inside the drawn iris and stay with it while the eye zooms.
      // Once the ink fades, the same outline grows beyond every screen corner.
      const inkVisible = 1 - smooth(0.28, 0.45, p);
      const centerX = width * 0.5 + (smallEye ? 3 : 4) * eyeScale * inkVisible;
      const centerY = height * 0.48 - (smallEye ? 8 : 10) * eyeScale * inkVisible;
      const radius = irisRadius * eyeScale * smooth(0.1, 0.19, p)
        + Math.hypot(width, height) * 0.75 * Math.pow(smooth(0.24, 0.48, p), 2);
      iris.current?.setAttribute(
        "transform",
        `translate(${centerX} ${centerY}) scale(${radius / 100})`,
      );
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
        <svg className={s.irisDefinition} aria-hidden="true" focusable="false">
          <defs>
            <clipPath id={irisId} clipPathUnits="userSpaceOnUse">
              <path ref={iris} d={irisOutline} transform="scale(0)" />
            </clipPath>
          </defs>
        </svg>
        <div className={s.portalAperture} style={{ clipPath: `url(#${irisId})` }} aria-hidden="true">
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
