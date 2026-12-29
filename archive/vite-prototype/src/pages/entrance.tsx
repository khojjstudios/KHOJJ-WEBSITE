import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Link } from "react-router-dom";
import { EyeArt } from "@/components/eye-art";
import { SearchMap } from "@/components/search-map";
import { field, useMotion } from "@/lib/field";

export function Entrance() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const eye = useRef<HTMLButtonElement>(null);
  const question = useRef<HTMLDivElement>(null);
  const touchY = useRef(0);
  const swiped = useRef(false);
  const { enabled, toggle } = useMotion();

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      delete document.documentElement.dataset.threshold;
    };
  }, []);
  useEffect(() => {
    if (open) return;
    let total = 0;
    const element = root.current;
    const scroll = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      total += Math.max(0, event.deltaY);
      if (total > 35) setOpen(true);
    };
    element?.addEventListener("wheel", scroll, { passive: false });
    return () => element?.removeEventListener("wheel", scroll);
  }, [open]);
  useEffect(() => {
    if (!open) return;
    field.reveal = 1;
    document.documentElement.dataset.threshold = "open";
    const context = gsap.context(() => {
      if (!enabled) {
        gsap.set(eye.current, { opacity: 0 });
        gsap.set(question.current, { opacity: 1 });
        return;
      }
      gsap
        .timeline()
        .to(eye.current, {
          scale: 19,
          opacity: 0,
          duration: 1.65,
          ease: "expo.inOut",
        })
        .fromTo(
          question.current,
          { opacity: 0, scale: 0.82, filter: "blur(15px)" },
          {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 1.4,
            ease: "expo.out",
          },
          0.7,
        );
    }, root);
    const timer = window.setTimeout(
      () => {
        const heading = question.current?.querySelector("h1");
        heading?.setAttribute("tabindex", "-1");
        heading?.focus({ preventScroll: true });
      },
      enabled ? 1200 : 0,
    );
    return () => {
      context.revert();
      clearTimeout(timer);
    };
  }, [open, enabled]);

  return (
    <main
      ref={root}
      className={`threshold ${open ? "threshold-open" : ""}`}
      onPointerMove={(event) => {
        if (!enabled || open || event.pointerType === "touch") return;
        const x = event.clientX / innerWidth - 0.5;
        const y = event.clientY / innerHeight - 0.5;
        eye.current?.style.setProperty("--eye-x", `${x * 20}px`);
        eye.current?.style.setProperty("--eye-y", `${y * 15}px`);
      }}
      onTouchStart={(event) => {
        touchY.current = event.touches[0].clientY;
        swiped.current = false;
      }}
      onTouchEnd={(event) => {
        if (!open && touchY.current - event.changedTouches[0].clientY > 30) {
          swiped.current = true;
          setOpen(true);
        }
      }}
    >
      <button
        ref={eye}
        className="threshold-eye"
        aria-label="Enter Khojj. Click, scroll, or swipe to look closer."
        aria-hidden={open}
        tabIndex={open ? -1 : 0}
        onClick={() => {
          if (!swiped.current) setOpen(true);
        }}
      >
        <span className="observing-eye">
          <EyeArt />
        </span>
      </button>
      {open && (
        <div ref={question} className="threshold-world">
          <header className="threshold-header">
            <Link to="/home" className="world-wordmark">
              khojj
            </Link>
            <div className="threshold-controls">
              <button
                className="utility-button"
                aria-pressed={enabled}
                onClick={toggle}
              >
                Motion {enabled ? "on" : "off"}
              </button>
              <Link to="/home" className="micro">
                LET ME WANDER ↗
              </Link>
            </div>
          </header>
          <SearchMap threshold />
          <div className="threshold-bottom micro">
            <span>AN INDEPENDENT CULTURAL STUDIO. BORN OUT OF INDIA.</span>
            <Link to="/studio">WHAT IS KHOJJ? ↗</Link>
          </div>
        </div>
      )}
      {!open && <h1 className="sr-only">Khojj. Always in search.</h1>}
    </main>
  );
}
