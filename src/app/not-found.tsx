import Link from "@/components/motion/TransitionLink";
import s from "@/components/refined/pages.module.css";

export default function NotFound() {
  return (
    <section className={s.page}>
      <header className={s.heading}>
        <p className={s.eyebrow}>404 / PAGE NOT FOUND</p>
        <h1 data-editorial-reveal="rise">
          Still
          <br />
          <em>searching.</em>
        </h1>
        <p>This page could not be found.</p>
        <Link href="/" className={s.textLink}>
          Return home <span>↗</span>
        </Link>
      </header>
    </section>
  );
}
