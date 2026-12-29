"use client";

import { useEffect, useRef } from "react";
import { useMotionMode } from "@/components/motion/preferences";
import type { ApprovedFilm } from "@/lib/approved-media";

export function LoopingProjectFilm({ film, project }: { film: ApprovedFilm; project: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const mode = useMotionMode();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let visible = false;
    const update = () => {
      if (visible && mode === "full" && !document.hidden) {
        void video.play().catch(() => {});
      } else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { threshold: 0.05 });
    observer.observe(video);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      video.pause();
    };
  }, [mode]);

  return (
    <video ref={ref} autoPlay={mode === "full"} muted loop playsInline preload="metadata"
      width={film.width} height={film.height} poster={film.poster}
      aria-label={`${project}: ${film.description}`}>
      <source src={film.src} type="video/mp4" />
    </video>
  );
}
