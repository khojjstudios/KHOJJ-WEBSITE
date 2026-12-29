"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { useMotionMode } from "./preferences";
import s from "./page-transitions.module.css";

type Navigate = (
  href: string,
  options: { replace?: boolean; scroll?: boolean },
) => void;
const Context = createContext<Navigate | null>(null);
export const usePageTransition = () => useContext(Context);

export function PageTransitions({ children }: { children: ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const mode = useMotionMode();
  const overlay = useRef<HTMLDivElement>(null);
  const aperture = useRef<SVGEllipseElement>(null);
  const eye = useRef<HTMLSpanElement>(null);
  const animation = useRef(0);
  const pending = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastPath = useRef(path);
  const [busy, setBusy] = useState(false);

  const paint = useCallback((open: number) => {
    aperture.current?.setAttribute("rx", String(1100 * Math.pow(open, 0.65)));
    aperture.current?.setAttribute("ry", String(1100 * Math.pow(open, 1.35)));
    if (eye.current)
      eye.current.style.opacity = String(Math.max(0, 1 - open * 5));
  }, []);
  const animate = useCallback(
    (from: number, to: number, duration: number, done: () => void) => {
      cancelAnimationFrame(animation.current);
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        if (mode === "reduced") {
          if (overlay.current)
            overlay.current.style.opacity = String(to === 0 ? ease : 1 - ease);
        } else paint(from + (to - from) * ease);
        if (t < 1) animation.current = requestAnimationFrame(tick);
        else done();
      };
      animation.current = requestAnimationFrame(tick);
    },
    [mode, paint],
  );
  const finish = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    pending.current = false;
    if (overlay.current) {
      overlay.current.dataset.active = "false";
      overlay.current.style.opacity = "";
    }
    setBusy(false);
  }, []);
  const navigate = useCallback<Navigate>(
    (href, options) => {
      if (pending.current) return;
      pending.current = true;
      setBusy(true);
      if (overlay.current) {
        overlay.current.dataset.active = "true";
        overlay.current.style.opacity = mode === "reduced" ? "0" : "1";
      }
      paint(mode === "reduced" ? 0 : 1);
      animate(1, 0, mode === "reduced" ? 160 : 550, () => {
        timer.current = setTimeout(() => {
          animate(0, 1, 350, finish);
        }, 5000);
        if (options.replace) router.replace(href, { scroll: options.scroll });
        else router.push(href, { scroll: options.scroll });
      });
    },
    [animate, finish, mode, paint, router],
  );
  useEffect(() => {
    if (path === lastPath.current) return;
    lastPath.current = path;
    if (!pending.current) return;
    if (timer.current) clearTimeout(timer.current);
    // Wait for the new server-rendered content to paint under the closed eye.
    animation.current = requestAnimationFrame(() => {
      animation.current = requestAnimationFrame(() =>
        animate(0, 1, mode === "reduced" ? 180 : 760, finish),
      );
    });
  }, [path, animate, finish, mode]);
  useEffect(
    () => () => {
      cancelAnimationFrame(animation.current);
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  return (
    <Context.Provider value={navigate}>
      {children}
      <div
        data-page-transition
        ref={overlay}
        className={s.overlay}
        data-active="false"
        aria-hidden="true"
      >
        <svg
          className={s.svg}
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
        >
          <defs>
            <mask id="khojj-page-iris">
              <rect width="1000" height="1000" fill="white" />
              <ellipse
                ref={aperture}
                cx="500"
                cy="500"
                rx="1100"
                ry="1100"
                fill="black"
              />
            </mask>
          </defs>
          <rect
            width="1000"
            height="1000"
            fill="#080808"
            mask="url(#khojj-page-iris)"
          />
        </svg>
        <span ref={eye} className={s.eye} />
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {busy ? "Opening page" : ""}
      </span>
    </Context.Provider>
  );
}
