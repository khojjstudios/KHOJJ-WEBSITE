import type { Course as CourseT } from "@/lib/content";

// One course of the tasting menu: a full-bleed colour plate. It paints its own
// plate (--bg / --fg / --ac); when the menu rail is live (html.tm-live) the plate
// is handed over on scroll instead, through :root --plate-bg / --plate-fg.
export function Course({ c, children, className = "", style, label }: {
  c: CourseT; children: React.ReactNode; className?: string; style?: React.CSSProperties; label?: string;
}) {
  return (
    <section
      id={c.id}
      className={`course ${className}`}
      data-course={c.id}
      style={{ "--bg": c.bg, "--fg": c.fg, "--ac": c.ac, ...style } as React.CSSProperties}
      aria-label={label ?? `Course ${c.no}: ${c.name}`}
    >
      {children}
    </section>
  );
}

/** The printed menu line at the top of a course: COURSE 03 / 08 · THE CITIES · one line. */
export function CourseHead({ c, total, meta, className = "" }: { c: CourseT; total: number; meta?: React.ReactNode; className?: string }) {
  return (
    <div className={`cc-head ${className}`}>
      <span className="cc-no">Course {c.no} <i>/ {String(total).padStart(2, "0")}</i></span>
      <span className="cc-name">{c.name}</span>
      <span className="cc-line">{c.line}</span>
      {meta && <span className="cc-meta">{meta}</span>}
    </div>
  );
}
