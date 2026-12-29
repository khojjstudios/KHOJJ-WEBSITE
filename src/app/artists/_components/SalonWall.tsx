"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent as RPointerEvent, type RefObject } from "react";
import { exhibits, houseEye, openCall, WALL_H, instagram, type FrameKind } from "../_data";
import { Art } from "./art";
import { HouseEye } from "./HouseEye";
import s from "../artists.module.css";

// frame + mat thickness per side, as a fraction of the piece's width.
// CSS reads the same numbers (as --fp / --mp) so drag bounds match the drawing.
const PAD: Record<FrameKind | "open", { fp: number; mp: number }> = {
  black: { fp: 0.035, mp: 0.1 },
  oak: { fp: 0.06, mp: 0.085 },
  float: { fp: 0.014, mp: 0.075 },
  taped: { fp: 0, mp: 0.045 },
  box: { fp: 0.03, mp: 0.035 },
  open: { fp: 0, mp: 0 },
};
const LABEL_H = 7; // label height under a frame, in wall %

type Pos = { dx: number; dy: number; r: number };
type Item = { key: string; x: number; y: number; w: number; h: number; r: number };

const items: Item[] = [
  ...exhibits.map((e) => {
    const p = PAD[e.frame];
    const inner = e.hang.w * (1 - 2 * (p.fp + p.mp));
    return { key: e.slug, x: e.hang.x, y: e.hang.y, w: e.hang.w, h: inner * (e.vh / e.vw) + e.hang.w * 2 * (p.fp + p.mp) + LABEL_H, r: e.hang.r };
  }),
  { key: "open", x: openCall.hang.x, y: openCall.hang.y, w: openCall.hang.w, h: openCall.hang.w * (4 / 3) + LABEL_H, r: openCall.hang.r },
];
const home = (): Record<string, Pos> => Object.fromEntries(items.map((it) => [it.key, { dx: 0, dy: 0, r: it.r }]));
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const bound = (it: Item, dx: number, dy: number) => ({
  dx: clamp(dx, -it.x + 0.5, 100 - it.x - it.w - 0.5),
  dy: clamp(dy, -it.y + 0.5, WALL_H - it.y - it.h - 0.5),
});

type Props = {
  editions: number[];
  lookRef: RefObject<HTMLElement | null>;
  onOpen: (i: number, from: HTMLElement) => void;
};

export function SalonWall({ editions, lookRef, onOpen }: Props) {
  const [pos, setPos] = useState<Record<string, Pos>>(home);
  const [z, setZ] = useState<Record<string, number>>({});
  const [settling, setSettling] = useState(false);
  const [say, setSay] = useState("");
  const wall = useRef<HTMLDivElement>(null);
  const zc = useRef(10);
  const settleT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const drag = useRef<{
    key: string; el: HTMLElement; sx: number; sy: number; dx: number; dy: number; W: number;
    moved: boolean; lx: number; lt: number; vx: number;
  } | null>(null);
  const justDragged = useRef(false);

  // hang the works as the wall comes into view (only once JS is here, so
  // nothing is hidden without it)
  useEffect(() => {
    const el = wall.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.armed = "";
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { el.dataset.in = ""; io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => () => clearTimeout(settleT.current), []);

  const settle = (next: Record<string, Pos>, msg: string) => {
    clearTimeout(settleT.current);
    setSettling(true);
    setPos(next);
    setSay(msg);
    settleT.current = setTimeout(() => setSettling(false), 1400);
  };
  const tidy = () => settle(Object.fromEntries(items.map((it) => [it.key, { dx: 0, dy: 0, r: 0 }])), "The wall is tidy again. Every frame is back on its nail, straight.");
  const shuffle = () => {
    const next: Record<string, Pos> = {};
    for (const it of items) next[it.key] = { ...bound(it, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 10), r: (Math.random() - 0.5) * 5 };
    settle(next, "Re-hung. The frames have moved around the wall.");
  };
  const front = (key: string) => setZ((o) => ({ ...o, [key]: ++zc.current }));

  const isSalon = () => window.matchMedia("(min-width: 900px)").matches;
  const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const down = (e: RPointerEvent<HTMLElement>, key: string) => {
    if (e.button !== 0 || !isSalon() || !wall.current) return;
    const el = e.currentTarget.closest<HTMLElement>("[data-item]");
    if (!el) return;
    const p = pos[key];
    drag.current = { key, el, sx: e.clientX, sy: e.clientY, dx: p.dx, dy: p.dy, W: wall.current.clientWidth, moved: false, lx: e.clientX, lt: e.timeStamp, vx: 0 };
    justDragged.current = false;
  };
  const move = (e: RPointerEvent<HTMLElement>, key: string) => {
    const d = drag.current;
    if (d && d.key === key) {
      const ox = e.clientX - d.sx, oy = e.clientY - d.sy;
      if (!d.moved) {
        if (Math.hypot(ox, oy) < 6) return;
        d.moved = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        d.el.dataset.dragging = "";
        front(key);
        resetTilt(e.currentTarget);
      }
      const it = items.find((i) => i.key === key)!;
      const b = bound(it, d.dx + (ox / d.W) * 100, d.dy + (oy / d.W) * 100);
      d.el.style.setProperty("--dx", String(b.dx));
      d.el.style.setProperty("--dy", String(b.dy));
      // the frame swings on its wire with the speed you move it
      const now = e.timeStamp;
      const v = (e.clientX - d.lx) / Math.max(1, now - d.lt);
      d.vx = d.vx * 0.7 + v * 0.3;
      d.lx = e.clientX; d.lt = now;
      if (!still()) d.el.style.setProperty("--swing", `${clamp(-d.vx * 9, -12, 12).toFixed(2)}deg`);
      return;
    }
    // hover: tilt toward the pointer, glass glare follows it
    if (still() || e.pointerType === "touch" || !isSalon()) return;
    const t = e.currentTarget;
    const r = t.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
    t.style.setProperty("--ry", `${(nx * 9).toFixed(2)}deg`);
    t.style.setProperty("--rx", `${(-ny * 7).toFixed(2)}deg`);
    t.style.setProperty("--gx", `${((nx + 0.5) * 100).toFixed(1)}%`);
    t.style.setProperty("--gy", `${((ny + 0.5) * 100).toFixed(1)}%`);
  };
  const up = (e: RPointerEvent<HTMLElement>, key: string) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.key !== key || !d.moved) return;
    justDragged.current = true;
    delete d.el.dataset.dragging;
    d.el.style.setProperty("--swing", "0deg");
    const dx = parseFloat(d.el.style.getPropertyValue("--dx")) || 0;
    const dy = parseFloat(d.el.style.getPropertyValue("--dy")) || 0;
    setPos((o) => ({ ...o, [key]: { ...o[key], dx, dy } }));
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };
  const resetTilt = (t: HTMLElement) => {
    t.style.setProperty("--rx", "0deg");
    t.style.setProperty("--ry", "0deg");
  };
  const nudge = (e: KeyboardEvent<HTMLElement>, key: string, name: string) => {
    const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!dir || !isSalon()) return;
    e.preventDefault();
    const step = e.shiftKey ? 5 : 1;
    const it = items.find((i) => i.key === key)!;
    front(key);
    setPos((o) => ({ ...o, [key]: { ...o[key], ...bound(it, o[key].dx + dir[0] * step, o[key].dy + dir[1] * step) } }));
    setSay(`${name} moved ${e.key.replace("Arrow", "").toLowerCase()}.`);
  };
  const look = (el: HTMLElement | null) => { lookRef.current = el; };

  const style = (key: string, it: Item, extra?: Record<string, string | number>) =>
    ({
      "--x": it.x, "--y": it.y, "--w": it.w,
      "--dx": pos[key].dx, "--dy": pos[key].dy, "--r": `${pos[key].r}deg`,
      zIndex: z[key] ?? 1,
      ...extra,
    }) as CSSProperties;

  return (
    <section className={s.salon} aria-labelledby="salon-h">
      <header className={s.roomHead}>
        <p className={s.note}><span>01</span></p>
        <div>
          <h2 id="salon-h" className={s.roomTitle}>The salon wall</h2>
          <p className={s.roomSub}>Drag a frame to re-hang it. Click one to walk into its room.</p>
        </div>
        <div className={s.wallTools}>
          <button type="button" className={s.chip} onClick={shuffle}>Re-hang it</button>
          <button type="button" className={`${s.chip} ${s.chipInk}`} onClick={tidy}>Tidy the wall</button>
        </div>
      </header>
      <p className={s.sr} id="frame-hint">Press Enter to enter the room. Use the arrow keys to move the frame on the wall; hold Shift to move it further.</p>
      <p className={s.sr} aria-live="polite">{say}</p>

      <p className={s.swipeHint} aria-hidden><span>Swipe along the wall</span><span>→</span></p>
      <div className={s.wallScroll}>
      <div className={s.wallWrap}>
        <div ref={wall} className={s.wall} data-settling={settling ? "" : undefined} style={{ "--wall-h": WALL_H } as CSSProperties}>
          {/* the house eye, hung like a portrait that watches you */}
          <figure className={s.roundel} style={{ "--x": houseEye.hang.x, "--y": houseEye.hang.y, "--w": houseEye.hang.w } as CSSProperties}>
            <span className={s.roundelFace}><HouseEye lookRef={lookRef} className={s.houseEye} /></span>
            <figcaption className={s.labelMini}>
              <b>The house eye</b>
              <span>Khoj = search. It looks where you look.</span>
            </figcaption>
          </figure>

          {exhibits.map((e, i) => {
            const it = items[i];
            const p = PAD[e.frame];
            return (
              <figure
                key={e.slug}
                data-item=""
                className={s.item}
                style={style(e.slug, it, { "--fp": p.fp, "--mp": p.mp, "--ar": `${e.vw} / ${e.vh}`, "--i": i })}
              >
                <button
                  type="button"
                  className={`${s.frame} ${s[`f_${e.frame}`]}`}
                  aria-label={`${e.name}, ${e.work}. Enter room ${e.room}.`}
                  aria-describedby="frame-hint"
                  data-cursor="drag or click"
                  onPointerDown={(ev) => down(ev, e.slug)}
                  onPointerMove={(ev) => move(ev, e.slug)}
                  onPointerUp={(ev) => up(ev, e.slug)}
                  onPointerCancel={(ev) => up(ev, e.slug)}
                  onPointerEnter={(ev) => look(ev.currentTarget)}
                  onPointerLeave={(ev) => { resetTilt(ev.currentTarget); look(null); }}
                  onFocus={(ev) => look(ev.currentTarget)}
                  onBlur={() => look(null)}
                  onKeyDown={(ev) => nudge(ev, e.slug, e.name)}
                  onClick={(ev) => {
                    if (justDragged.current) { justDragged.current = false; return; }
                    onOpen(i, ev.currentTarget);
                  }}
                >
                  <span className={s.lamp} aria-hidden />
                  <span className={s.hang}>
                    <span className={s.tilt}>
                      {e.frame === "taped" && <><span className={`${s.tape} ${s.tapeL}`} /><span className={`${s.tape} ${s.tapeR}`} /></>}
                      <span className={s.mat}>
                        <Art e={e} edition={editions[i]} id={`w-${e.slug}`} className={s.art} />
                        {(e.frame === "black" || e.frame === "oak") && (
                          <span className={s.pencil} aria-hidden>
                            <i>{editions[i]}/∞</i>
                            <i>{e.work}</i>
                            <i>khojj</i>
                          </span>
                        )}
                      </span>
                      <span className={s.glare} aria-hidden />
                    </span>
                  </span>
                </button>
                <figcaption className={s.labelMini}>
                  <b>{e.name}</b>
                  <span>{e.number} · {e.role}</span>
                  <span><em>{e.work}</em>, ed. {editions[i]}/∞ · {e.chapter}</span>
                  <a href={instagram(e.handle)} target="_blank" rel="noreferrer">Collection of @{e.handle} ↗</a>
                </figcaption>
              </figure>
            );
          })}

          {/* the empty frame: an open call */}
          <figure data-item="" className={`${s.item} ${s.itemOpen}`} style={style("open", items[items.length - 1], { "--fp": 0, "--mp": 0, "--ar": "3 / 4", "--i": exhibits.length })}>
            <Link
              href="/contact"
              className={`${s.frame} ${s.f_open}`}
              aria-describedby="frame-hint"
              data-cursor="hang your work"
              onPointerDown={(ev) => down(ev, "open")}
              onPointerMove={(ev) => move(ev, "open")}
              onPointerUp={(ev) => up(ev, "open")}
              onPointerCancel={(ev) => up(ev, "open")}
              onPointerEnter={(ev) => look(ev.currentTarget)}
              onPointerLeave={(ev) => { resetTilt(ev.currentTarget); look(null); }}
              onFocus={(ev) => look(ev.currentTarget)}
              onBlur={() => look(null)}
              onKeyDown={(ev) => nudge(ev, "open", "The empty frame")}
              onClick={(ev) => { if (justDragged.current) { justDragged.current = false; ev.preventDefault(); } }}
            >
              <span className={s.hang}>
                <span className={s.tilt}>
                  <OpenFrame />
                  <span className={s.openText}>
                    <span className={s.openNo}>ARTIST//00?</span>
                    <span className={s.openTitle}>Your work could hang here</span>
                    <span className={s.openCta}>Tell us what you make →</span>
                  </span>
                </span>
              </span>
            </Link>
            <figcaption className={s.labelMini}>
              <b>You?</b>
              <span>ARTIST//00? · whatever you make</span>
              <span>If you make things, there’s a seat for you.</span>
            </figcaption>
          </figure>

          <div className={s.placard} aria-hidden>
            <b>Please touch the art.</b>
            <span>Drag to re-hang · click to enter a room</span>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

// a hand-drawn frame: two loose passes of a wobbly rectangle
function OpenFrame() {
  // fixed wobble tables, so server and browser draw the same line
  const J = [[2, -1, 3, 1, -2, 2, 1, -1, 2, -2, 1, 3, -1, 2, 2, -1, -2, 1, 1, -2, 2, 1, -1, -2, 1, 2], [-3, 2, 1, -2, 3, 1, -2, 3, -1, 2, -3, 1, 2, -2, -1, 3, 2, -2, -3, 1, -1, 3, 2, -1, -2, -3]];
  const pass = (o: number) => {
    const w = (n: number) => J[o][n - 1];
    return `M${6 + w(1)} ${8 + w(2)} C ${80 + w(3)} ${4 + w(4)}, ${220 + w(5)} ${9 + w(6)}, ${294 + w(7)} ${6 + w(8)} C ${297 + w(9)} ${120 + w(10)}, ${292 + w(11)} ${280 + w(12)}, ${295 + w(13)} ${393 + w(14)} C ${200 + w(15)} ${397 + w(16)}, ${90 + w(17)} ${391 + w(18)}, ${5 + w(19)} ${395 + w(20)} C ${8 + w(21)} ${270 + w(22)}, ${3 + w(23)} ${130 + w(24)}, ${9 + w(25)} ${4 + w(26)}`;
  };
  return (
    <svg className={s.openSvg} viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden>
      <path d={pass(0)} pathLength={1} className={s.openPass} />
      <path d={pass(1)} pathLength={1} className={`${s.openPass} ${s.openPass2}`} />
      <path d="M150 -26 L 60 8 M150 -26 L 240 8" className={s.openWire} />
      <circle cx="150" cy="-28" r="4" className={s.openNail} />
    </svg>
  );
}
