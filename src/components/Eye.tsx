"use client";
import { useEffect, useId, useRef } from "react";
import { ALMOND, IRIS, LIDS, PUPIL, TRACE, VIEWBOX } from "./eye/rig";
import { mountEye } from "./eye/engine";
import styles from "./eye/Eye.module.css";

// The KHOJJ eye: search / finding. A real rig, traced from the founder's artwork:
// static hatched lids, and an eyeball (iris + pupil) that moves inside the almond.
// It follows the pointer, searches with saccades when idle, blinks, squints when you
// hover it, and dilates when you find a link. All motion lives in ./eye/engine.ts.

type Props = { className?: string; style?: React.CSSProperties; follow?: boolean; range?: number; label?: string };

export function Eye({ className = "", style, follow = true, range = 1, label }: Props) {
  const id = `eye${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const root = useRef<HTMLSpanElement>(null);
  const ball = useRef<SVGGElement>(null);
  const pupil = useRef<SVGGElement>(null);
  const lid = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!root.current || !ball.current || !pupil.current || !lid.current) return;
    return mountEye({ root: root.current, ball: ball.current, pupil: pupil.current, lid: lid.current, follow, range });
  }, [follow, range]);

  return (
    <span
      ref={root}
      className={`eye ${styles.eye} ${className}`}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <svg viewBox={VIEWBOX} xmlns="http://www.w3.org/2000/svg" className={styles.svg}>
        <defs>
          <clipPath id={`${id}o`}>
            <path d={ALMOND} />
          </clipPath>
          {/* a fixed catchlight: the pupil slides under it, like a real eye under a lamp */}
          <mask id={`${id}c`} maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="2640">
            <rect width="1600" height="2640" fill="#fff" />
            <circle cx="812" cy="1196" r="30" fill="#000" />
          </mask>
        </defs>
        <g ref={lid}>
          <g clipPath={`url(#${id}o)`}>
            <g ref={ball}>
              <g transform={TRACE}>
                <path d={IRIS} fill="currentColor" />
              </g>
              <g ref={pupil} mask={`url(#${id}c)`}>
                <g transform={TRACE}>
                  <path d={PUPIL} fill="currentColor" />
                </g>
              </g>
            </g>
          </g>
          <g transform={TRACE}>
            <path d={LIDS} fill="currentColor" />
          </g>
        </g>
      </svg>
    </span>
  );
}
