"use client";
import { useEffect, useState } from "react";
import s from "./chapter.module.css";

// The letterpress menu rail: which course you're on, and a way to jump between them.
export function CourseRail({ courses, title }: { courses: { id: string; name: string }[]; title: string }) {
  const [cur, setCur] = useState(0);
  useEffect(() => {
    const els = courses.map((c) => document.getElementById(c.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCur(Math.max(0, courses.findIndex((c) => c.id === e.target.id)));
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [courses]);
  const n = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <nav className={s.rail} aria-label={`${title}: courses`}>
      <p className={s.railNow} aria-live="polite">
        <i aria-hidden />
        <span>COURSE {n(cur)} / {n(courses.length - 1)}</span>
        <b>{courses[cur]?.name}</b>
      </p>
      <ol className={s.railList}>
        {courses.map((c, i) => (
          <li key={c.id}>
            <a href={`#${c.id}`} aria-current={i === cur ? "step" : undefined}>
              <span>{n(i)}</span> {c.name}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
