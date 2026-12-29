import s from "@/components/refined/pages.module.css";

export default function Loading() {
  return (
    <section className={s.page} aria-busy="true">
      <header className={s.heading}>
        <p className={s.eyebrow} role="status">
          Loading project…
        </p>
      </header>
    </section>
  );
}
