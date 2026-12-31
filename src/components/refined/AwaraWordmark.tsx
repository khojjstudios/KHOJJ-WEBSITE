"use client";

import localFont from "next/font/local";
import { useEffect, useRef, useState } from "react";
import { useMotionMode } from "@/components/motion/preferences";
import s from "./awara-wordmark.module.css";

const latin = localFont({ src: "../../app/fonts/InstrumentSerif-Italic.ttf", weight: "400", style: "italic", display: "swap", preload: false });
const hindi = localFont({ src: "../../app/fonts/YatraOne-Regular.ttf", weight: "400", display: "swap", preload: false });
const malayalam = localFont({ src: "../../app/fonts/awara/NotoSerifMalayalam-Awara.woff2", weight: "500", display: "swap", preload: false });
const bengali = localFont({ src: "../../app/fonts/awara/NotoSerifBengali-Awara.woff2", weight: "500", display: "swap", preload: false });
const tamil = localFont({ src: "../../app/fonts/awara/NotoSerifTamil-Awara.woff2", weight: "500", display: "swap", preload: false });

const scripts = [
  { language: "en", text: "AWARA.", face: latin.className },
  { language: "hi", text: "आवारा.", face: hindi.className },
  { language: "ml", text: "ആവാര.", face: malayalam.className },
  { language: "bn", text: "আওয়ারা.", face: bengali.className },
  { language: "ta", text: "ஆவாரா.", face: tamil.className },
];

/** One stable heading for assistive technology; the scripts are visual variations. */
export function AwaraWordmark({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  const root = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const mode = useMotionMode();

  useEffect(() => {
    const element = root.current;
    if (!element || mode !== "full") return;
    let inView = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    const sync = () => {
      if (inView && document.visibilityState === "visible") {
        timer ??= setInterval(() => setActive(index => (index + 1) % scripts.length), 3200);
      } else {
        clearInterval(timer);
        timer = undefined;
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, { threshold: 0.15 });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [mode]);

  const visible = mode === "full" ? active : 0;
  return (
    <span ref={root} className={`${s.wordmark}${compact ? ` ${s.compact}` : ""} ${className}`} data-motion={mode} data-awara-wordmark>
      <span className="sr-only">Awara.</span>
      <span className={s.frame} aria-hidden="true">
        {scripts.map((script, index) => (
          <span key={script.language} lang={script.language} className={`${s.script} ${script.face}`}
            data-active={visible === index}>
            {script.text}
          </span>
        ))}
      </span>
    </span>
  );
}
