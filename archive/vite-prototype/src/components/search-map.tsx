import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { field, useMotion, worlds } from "@/lib/field";
import { SearchHandle } from "@/components/observatory";

const positions = [
  { x: 14, y: 28, rotation: -8 },
  { x: 68, y: 19, rotation: 7 },
  { x: 49, y: 74, rotation: -5 },
  { x: 83, y: 49, rotation: -8 },
  { x: 18, y: 79, rotation: 6 },
  { x: 75, y: 84, rotation: 7 },
];

export function SearchMap({ threshold = false }: { threshold?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const { enabled } = useMotion();
  useEffect(() => {
    if (!enabled || matchMedia("(pointer: coarse)").matches) return;
    let raf = 0;
    const nodes = Array.from(
      root.current?.querySelectorAll<HTMLElement>(".search-node") ?? [],
    );
    const render = () => {
      nodes.forEach((node, index) => {
        const point = positions[index];
        const dx = field.x * innerWidth - (point.x / 100) * innerWidth;
        const dy = field.y * innerHeight - (point.y / 100) * innerHeight;
        const distance = Math.hypot(dx, dy);
        const force = Math.max(0, 1 - distance / 340);
        node.style.setProperty("--push-x", `${-dx * force * 0.11}px`);
        node.style.setProperty("--push-y", `${-dy * force * 0.11}px`);
      });
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [enabled]);
  return (
    <div
      ref={root}
      className={`search-map ${threshold ? "threshold-map" : ""}`}
    >
      <svg
        className="map-orbits"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <ellipse
          cx="600"
          cy="400"
          rx="390"
          ry="230"
          transform="rotate(-25 600 400)"
        />
        <ellipse
          cx="600"
          cy="400"
          rx="460"
          ry="290"
          transform="rotate(24 600 400)"
        />
        <path d="M150 180 Q540 620 1000 350 M220 650 Q390 70 850 160" />
      </svg>
      <div className="map-question">
        <span className="micro">
          {threshold
            ? "YOU’RE HERE. FOLLOW SOMETHING."
            : "A CULTURAL STUDIO. A CONTINUOUS SEARCH."}
        </span>
        <h1
          aria-label={
            threshold ? "What are you curious about?" : "Always in search."
          }
        >
          {threshold ? (
            <>
              What are you
              <br />
              <em>curious</em>
              <br />
              about<span>?</span>
            </>
          ) : (
            <>
              Always
              <br />
              <em>in search</em>
              <span>.</span>
            </>
          )}
        </h1>
        <p>
          {threshold
            ? "No right answer. No wrong turn."
            : "Culture isn’t a fixed thing. Neither are we."}
        </p>
      </div>
      <nav className="search-nodes" aria-label="Explore Khojj’s universe">
        {worlds.map((world, index) => (
          <Link
            key={world.path}
            to={world.path}
            className={`search-node node-${index}`}
            style={
              {
                "--node-x": `${positions[index].x}%`,
                "--node-y": `${positions[index].y}%`,
                "--node-r": `${positions[index].rotation}deg`,
              } as CSSProperties
            }
          >
            <span className="node-coordinate">
              [{world.number}] {world.title.toUpperCase()}
            </span>
            <span className="node-phrase">{world.phrase}</span>
            <span className="node-note">{world.note} ↗</span>
            <span className="node-pin" aria-hidden="true" />
          </Link>
        ))}
      </nav>
      <span className="map-instruction micro">
        MOVE THROUGH IT. SOMETHING MOVES BACK.
      </span>
      <SearchHandle />
    </div>
  );
}
