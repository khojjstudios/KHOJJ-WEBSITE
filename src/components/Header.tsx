"use client";
import Link from "@/components/motion/TransitionLink";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/content";
import s from "./refined/header.module.css";

const links = [
  { href: "/research", label: "Research" },
  { href: "/chapters", label: "Originals" },
  { href: "/gatherings", label: "Gatherings" },
  { href: "/artists", label: "Collective" },
  { href: "/about", label: "About Khojj" },
  { href: "/practice", label: "Practice" },
  { href: "/press", label: "Press" },
  { href: "/contact", label: "Contact" },
];
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panel = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 40);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    const element = panel.current;
    if (!open || !element) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = before;
    };
  }, [open]);
  const isHero = path === "/" && !scrolled && !open;
  return (
    <>
      <header
        data-site-header
        className={`${s.header} ${isHero ? s.light : ""} ${scrolled ? s.scrolled : ""}`}
      >
        <Link href="/" className={s.wordmark} aria-label="Khojj home">
          KHOJJ
        </Link>
        <nav className={s.desktop} aria-label="Main navigation">
          {links.slice(0, 5).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={path === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className={s.actions}>
          <Link href="/contact" className={s.contact}>
            Work with Khojj <span>↗</span>
          </Link>
          <button
            ref={trigger}
            type="button"
            onClick={() => setOpen(true)}
            className={s.menuButton}
            aria-label="Open navigation"
            aria-expanded={open}
            aria-controls="refined-menu"
          >
            <span /> <span />
          </button>
        </div>
      </header>
      <dialog
        id="refined-menu"
        ref={panel}
        className={`${s.panel} ${open ? s.open : ""}`}
        aria-label="Site navigation"
        onCancel={() => setOpen(false)}
        data-lenis-prevent
      >
        <div className={s.panelTop}>
          <Link href="/" className={s.wordmark} onClick={() => setOpen(false)}>
            KHOJJ
          </Link>
          <button
            autoFocus
            type="button"
            onClick={() => {
              setOpen(false);
              trigger.current?.focus();
            }}
          >
            Close <span>×</span>
          </button>
        </div>
        <div className={s.panelBody}>
          <p>
            Independent cultural studio.
            <br />
            Born in India. Working across mediums.
          </p>
          <nav aria-label="Full navigation">
            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                <span>0{index + 1}</span>
                {link.label}
                <span>↗</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className={s.panelBottom}>
          <span>Always in search.</span>
          <a href={site.instagram} target="_blank" rel="noreferrer">
            Instagram ↗
          </a>
        </div>
      </dialog>
    </>
  );
}
