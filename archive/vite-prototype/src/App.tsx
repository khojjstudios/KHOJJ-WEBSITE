import { lazy, Suspense, useEffect, useRef } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Observatory } from "@/components/observatory";
import { field } from "@/lib/field";
import { Entrance } from "@/pages/entrance";
import { Home } from "@/pages/home";
import "./editorial.css";

const Research = lazy(() =>
  import("@/pages/worlds").then((module) => ({ default: module.Research })),
);
const Originals = lazy(() =>
  import("@/pages/worlds").then((module) => ({ default: module.Originals })),
);
const Gatherings = lazy(() =>
  import("@/pages/worlds").then((module) => ({ default: module.Gatherings })),
);
const Production = lazy(() =>
  import("@/pages/worlds").then((module) => ({ default: module.Production })),
);
const Collective = lazy(() =>
  import("@/pages/worlds").then((module) => ({ default: module.Collective })),
);
const Store = lazy(() =>
  import("@/pages/worlds").then((module) => ({ default: module.Store })),
);
const Studio = lazy(() =>
  import("@/pages/worlds").then((module) => ({ default: module.Studio })),
);
const PracticeIndex = lazy(() =>
  import("@/pages/worlds").then((module) => ({
    default: module.PracticeIndex,
  })),
);
const NotFound = lazy(() =>
  import("@/pages/worlds").then((module) => ({ default: module.NotFound })),
);

function PageEffects() {
  const { pathname } = useLocation();
  const previous = useRef<string | null>(null);
  useEffect(() => {
    const names: Record<string, string> = {
      "/": "Always in search",
      "/home": "The Search Field",
      "/research": "A Living Question",
      "/originals": "Original Worlds",
      "/gatherings": "Come a Little Closer",
      "/production": "Make It Felt",
      "/collective": "Never Alone",
      "/store": "Still Becoming",
      "/studio": "An Act of Searching",
      "/practice": "Many Ways In",
    };
    document.title = `${names[pathname] ?? "The Unfound"} — Khojj`;
    document.documentElement.style.setProperty(
      "--arrival-x",
      `${field.x * innerWidth}px`,
    );
    document.documentElement.style.setProperty(
      "--arrival-y",
      `${field.y * innerHeight}px`,
    );
    window.scrollTo({ top: 0, behavior: "instant" });
    const timer = window.setTimeout(() => {
      if (previous.current !== null && pathname !== "/") {
        const heading = document.querySelector<HTMLElement>("main h1");
        heading?.setAttribute("tabindex", "-1");
        heading?.focus({ preventScroll: true });
      }
      previous.current = pathname;
    }, 120);
    return () => clearTimeout(timer);
  }, [pathname]);
  return null;
}
function App() {
  return (
    <BrowserRouter>
      <Observatory>
        <PageEffects />
        <Suspense
          fallback={
            <main className="world-loading" aria-live="polite">
              <span className="micro">FOLLOWING A THREAD…</span>
            </main>
          }
        >
          <Routes>
            <Route path="/" element={<Entrance />} />
            <Route path="/home" element={<Home />} />
            <Route path="/research" element={<Research />} />
            <Route path="/originals" element={<Originals />} />
            <Route path="/gatherings" element={<Gatherings />} />
            <Route path="/production" element={<Production />} />
            <Route path="/collective" element={<Collective />} />
            <Route path="/store" element={<Store />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/practice" element={<PracticeIndex />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Observatory>
    </BrowserRouter>
  );
}
export default App;
