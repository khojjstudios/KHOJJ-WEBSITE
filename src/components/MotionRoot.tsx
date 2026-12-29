"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { useMotionMode } from "@/components/motion/preferences";

// One client island that wires up the whole site's motion, so pages can stay
// server components and just use data attributes:
//   data-reveal ("", "pop", "left", "clip")  → fades/slides in on view
//   data-lines                               → split headline lines slide up
//   .scrib                                   → scribble draws itself in
//   data-speed="0.2"                         → parallax drift
//   .shift > [data-shift="bg fg accent"]     → colour handoff on scroll (the zone,
//                                              and :root follow)
//   data-scrub                               → sets --p (0→1) as it scrolls through
// Motion is enabled by default and stops when the visitor turns it off.
// The live smooth-scroller, for components that scroll on purpose (the menu rail).
let activeLenis: Lenis | null = null;
/** Smooth-scroll to a y position (falls back to native scrolling). */
export function scrollToY(y: number, immediate = false) {
  if (activeLenis && !immediate)
    activeLenis.scrollTo(y, {
      duration: 1.6,
      easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    });
  else window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
}

export function MotionRoot() {
  const path = usePathname();
  const mode = useMotionMode();
  const lenisRef = useRef<Lenis | null>(null);
  const scanRef = useRef<() => void>(() => {});

  useEffect(() => {
    // html.static (the ?static=1 dev aid) shows everything in its final state
    const still =
      mode === "reduced" ||
      document.documentElement.classList.contains("static");
    document.documentElement.dataset.motion = mode;
    const seen = new WeakSet<Element>();
    const parallax = new Set<HTMLElement>();
    const scrubs = new Set<HTMLElement>();

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            reveal.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const zones = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const zone = (e.target as HTMLElement).closest<HTMLElement>(".shift");
          const [bg, fg, ac] = (
            (e.target as HTMLElement).dataset.shift || ""
          ).split(" ");
          if (zone && bg) {
            zone.style.setProperty("--shift-bg", bg);
            zone.style.setProperty("--shift-fg", fg || "var(--ink)");
            if (ac) {
              zone.style.setProperty("--shift-ac", ac);
              document.documentElement.style.setProperty("--zone-accent", ac);
            }
          }
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );

    const scan = () => {
      document
        .querySelectorAll<HTMLElement>(
          "[data-reveal], [data-editorial-reveal], [data-lines], .scrib",
        )
        .forEach((el) => {
          if (seen.has(el)) return;
          seen.add(el);
          if (still) el.classList.add("in");
          else {
            if (
              el.hasAttribute("data-editorial-reveal") &&
              el.getBoundingClientRect().top > window.innerHeight
            )
              el.classList.remove("in");
            reveal.observe(el);
          }
        });
      document.querySelectorAll<HTMLElement>("[data-shift]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        zones.observe(el);
      });
      if (!still) {
        document
          .querySelectorAll<HTMLElement>("[data-speed]")
          .forEach((el) => parallax.add(el));
        document
          .querySelectorAll<HTMLElement>("[data-scrub]")
          .forEach((el) => scrubs.add(el));
      }
    };
    // Wait until the streamed page has hydrated before touching any
    // React-owned attributes (classes, inline styles), or hydration mismatches.
    const mo = new MutationObserver(() => scan());
    let started = false;
    let disposed = false;
    const start = () => {
      if (started || disposed) return;
      started = true;
      scanRef.current = scan;
      scan();
      mo.observe(document.body, { childList: true, subtree: true });
      if (!still) onScroll();
    };
    // Don't wait for window "load" (every image and the video): on heavy pages that
    // left covers blank for seconds. Two frames after this effect, the static page
    // has hydrated; an idle callback (max 300 ms) gives streamed segments a beat.
    const ric = (cb: () => void) =>
      "requestIdleCallback" in window
        ? window.requestIdleCallback(cb, { timeout: 300 })
        : setTimeout(cb, 120);
    const kick = () =>
      requestAnimationFrame(() => requestAnimationFrame(() => ric(start)));
    if (document.readyState !== "loading") kick();
    else document.addEventListener("DOMContentLoaded", kick, { once: true });
    const loaded = () => {
      if (started && !disposed) scan();
    };
    window.addEventListener("load", loaded, { once: true });

    if (still)
      return () => {
        disposed = true;
        window.removeEventListener("load", loaded);
        document.removeEventListener("DOMContentLoaded", kick);
        reveal.disconnect();
        zones.disconnect();
        mo.disconnect();
      };

    // smooth scroll
    const lenis = new Lenis({
      autoRaf: true,
      anchors: { offset: -120 },
      lerp: 0.11,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;
    activeLenis = lenis;

    // parallax
    let raf = 0;
    const vh = () => window.innerHeight;
    const tick = () => {
      raf = 0;
      const h = vh();
      parallax.forEach((el) => {
        if (!el.isConnected) {
          parallax.delete(el);
          return;
        }
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > h + 200) return;
        const sp = parseFloat(el.dataset.speed || "0");
        const off = (r.top + r.height / 2 - h / 2) * -sp;
        el.style.translate = `0 ${off.toFixed(1)}px`;
      });
      scrubs.forEach((el) => {
        if (!el.isConnected) {
          scrubs.delete(el);
          return;
        }
        const r = el.getBoundingClientRect();
        // 0 when the top enters the bottom of the screen, 1 when the element's
        // scrollable length has passed (works for tall sticky wrappers too)
        const p =
          el.dataset.scrub === "pin"
            ? Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - h)))
            : Math.min(
                1,
                Math.max(0, (h - r.top) / Math.max(1, r.height + h * 0.4)),
              );
        el.style.setProperty("--p", p.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    lenis.on("scroll", onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      disposed = true;
      window.removeEventListener("load", loaded);
      document.removeEventListener("DOMContentLoaded", kick);
      reveal.disconnect();
      zones.disconnect();
      mo.disconnect();
      lenis.destroy();
      lenisRef.current = null;
      activeLenis = null;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [mode]);

  // new page: pick up its elements and re-measure
  useEffect(() => {
    scanRef.current();
    lenisRef.current?.resize();
    document.documentElement.style.removeProperty("--zone-accent");
  }, [path]);

  return null;
}
