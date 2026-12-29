import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { ReactNode, PointerEvent } from "react";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { field, MotionContext, useMotion, worlds } from "@/lib/field";

const FieldCanvas = lazy(() => import("@/components/field-canvas"));
const lightPaths = ["/originals", "/gatherings", "/store", "/studio"];

export function Observatory({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [enabled, setEnabled] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [menu, setMenu] = useState(false);
  const cursor = useRef<HTMLDivElement>(null);
  const isEntrance = pathname === "/";
  const [graphicsReady, setGraphicsReady] = useState(() => pathname !== "/");
  const light = lightPaths.includes(pathname);
  const world = worlds.find((item) => item.path === pathname);

  useEffect(() => {
    const wake = () => setGraphicsReady(true);
    window.addEventListener("pointerdown", wake, { once: true, passive: true });
    window.addEventListener("wheel", wake, { once: true, passive: true });
    window.addEventListener("keydown", wake, { once: true });
    return () => {
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("wheel", wake);
      window.removeEventListener("keydown", wake);
    };
  }, [isEntrance]);

  useEffect(() => {
    field.palette = light ? 1 : 0;
    field.reveal = isEntrance ? 0 : 1;
    document.documentElement.dataset.theme = light ? "paper" : "ink";
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", light ? "#e9e5da" : "#11130f");
  }, [light, isEntrance, pathname]);

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setEnabled(!query.matches);
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);

  useEffect(() => {
    let lastX = innerWidth / 2,
      lastY = innerHeight / 2,
      lastTime = 0,
      raf = 0,
      lastTrail = 0;
    const move = (event: globalThis.PointerEvent) => {
      if (event.pointerType === "touch" && !field.drag) return;
      const now = performance.now();
      const elapsed = Math.max(now - lastTime, 16);
      field.velocity = Math.min(
        3,
        Math.hypot(event.clientX - lastX, event.clientY - lastY) / elapsed / 2,
      );
      field.x = event.clientX / innerWidth;
      field.y = event.clientY / innerHeight;
      field.active = true;
      document.documentElement.style.setProperty(
        "--search-x",
        `${event.clientX}px`,
      );
      document.documentElement.style.setProperty(
        "--search-y",
        `${event.clientY}px`,
      );
      lastX = event.clientX;
      lastY = event.clientY;
      lastTime = now;
      if (now - lastTrail > 55) {
        field.trail.pop();
        field.trail.unshift({ x: field.x, y: field.y, age: 1 });
        lastTrail = now;
      }
      if (cursor.current) {
        cursor.current.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
        cursor.current.dataset.active = "true";
        cursor.current.dataset.link = String(
          Boolean((event.target as HTMLElement).closest("a,button")),
        );
      }
    };
    const decay = () => {
      field.velocity *= 0.94;
      field.trail.forEach((point) => {
        point.age *= 0.975;
      });
      raf = requestAnimationFrame(decay);
    };
    if (enabled) raf = requestAnimationFrame(decay);
    window.addEventListener("pointermove", move, { passive: true });
    const leave = () => {
      if (cursor.current) cursor.current.dataset.active = "false";
    };
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  return (
    <MotionContext.Provider
      value={{ enabled, toggle: () => setEnabled((value) => !value) }}
    >
      <div
        className={`observatory ${enabled ? "motion-on" : "motion-off"}`}
        data-theme={light ? "paper" : "ink"}
        data-scene={isEntrance ? "entrance" : pathname.slice(1)}
      >
        <div className="field-fallback" aria-hidden="true" />
        {enabled && (graphicsReady || !isEntrance) && (
          <Suspense fallback={null}>
            <FieldCanvas />
          </Suspense>
        )}
        <div className="surface-grain" aria-hidden="true" />
        {!isEntrance && (
          <>
            <a className="skip-link" href="#main">
              Skip to content
            </a>
            <header className="world-header">
              <Link
                to="/home"
                className="world-wordmark"
                aria-label="Khojj search field"
              >
                khojj<span>*</span>
              </Link>
              <Link to="/studio" className="world-descriptor">
                AN INDEPENDENT, NOMADIC
                <br />
                CULTURAL STUDIO. BORN OUT OF INDIA.
              </Link>
              <div className="world-controls">
                <Button
                  variant="ghost"
                  className="utility-button motion-switch"
                  onClick={() => setEnabled((value) => !value)}
                  aria-pressed={enabled}
                >
                  Motion <span>{enabled ? "on" : "off"}</span>
                </Button>
                <Dialog open={menu} onOpenChange={setMenu}>
                  <DialogTrigger
                    render={
                      <Button variant="ghost" className="utility-button" />
                    }
                  >
                    Index <Plus size={14} />
                  </DialogTrigger>
                  <DialogContent
                    className="universe-menu"
                    showCloseButton={false}
                  >
                    <DialogHeader className="sr-only">
                      <DialogTitle>Ways into Khojj</DialogTitle>
                      <DialogDescription>
                        Choose a practice. Every page is also available through
                        this index.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="universe-menu-top">
                      <span className="world-wordmark">khojj</span>
                      <DialogClose
                        render={
                          <Button variant="ghost" className="utility-button" />
                        }
                      >
                        Close <X size={18} />
                      </DialogClose>
                    </div>
                    <div className="universe-menu-body">
                      <p className="micro">
                        NO FIXED CENTRE.
                        <br />
                        MANY WAYS IN.
                      </p>
                      <nav aria-label="Full site index">
                        {[
                          {
                            path: "/home",
                            title: "The search field",
                            number: "00",
                          },
                          ...worlds,
                          {
                            path: "/studio",
                            title: "About Khojj",
                            number: "07",
                          },
                        ].map((item) => (
                          <Link
                            to={item.path}
                            key={item.path}
                            onClick={() => setMenu(false)}
                          >
                            <span>{item.number}</span>
                            {item.title}
                            <ArrowUpRight strokeWidth={1} />
                          </Link>
                        ))}
                      </nav>
                    </div>
                    <div className="universe-menu-bottom">
                      <Link to="/" onClick={() => setMenu(false)}>
                        Begin again ↗
                      </Link>
                      <span>ALWAYS IN SEARCH.</span>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </header>
            <div className="world-status">
              <span>
                <i />{" "}
                {world
                  ? `${world.number} / ${world.title.toUpperCase()}`
                  : pathname === "/studio"
                    ? "07 / THE STUDIO"
                    : "00 / THE SEARCH FIELD"}
              </span>
              <span className="status-philosophy">ALWAYS IN SEARCH.</span>
              <Link to="/home">
                Find another way <ArrowUpRight size={13} />
              </Link>
            </div>
          </>
        )}
        {children}
        {enabled && (
          <div ref={cursor} className="observer-cursor" aria-hidden="true">
            <span />
            <span />
          </div>
        )}
      </div>
    </MotionContext.Provider>
  );
}

export function SearchHandle() {
  const { enabled } = useMotion();
  const handle = useRef<HTMLButtonElement>(null);
  const drag = (event: PointerEvent<HTMLButtonElement>) => {
    if (!field.drag) return;
    field.x = Math.min(0.94, Math.max(0.06, event.clientX / innerWidth));
    field.y = Math.min(0.88, Math.max(0.15, event.clientY / innerHeight));
    field.active = true;
    document.documentElement.style.setProperty(
      "--search-x",
      `${field.x * innerWidth}px`,
    );
    document.documentElement.style.setProperty(
      "--search-y",
      `${field.y * innerHeight}px`,
    );
    if (handle.current) {
      handle.current.style.left = `${field.x * 100}%`;
      handle.current.style.top = `${field.y * 100}%`;
    }
  };
  if (!enabled) return null;
  return (
    <button
      ref={handle}
      className="touch-search"
      aria-label="Drag to move the search lens"
      onPointerDown={(event) => {
        field.drag = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        drag(event);
      }}
      onPointerMove={drag}
      onPointerUp={() => {
        field.drag = false;
      }}
      onPointerCancel={() => {
        field.drag = false;
      }}
    >
      <span>+</span>
      <small>DRAG TO SEARCH</small>
    </button>
  );
}
