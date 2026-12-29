"use client";
import { useEffect, useRef, useState } from "react";
import s from "../sit.module.css";

// A split-flap departures board. It renders the final text (so it reads with
// no JS and under reduced motion), then, the first time it's seen, every flap
// runs through the alphabet to its letter, column by column. One row can
// cycle through a list of values (the cities we've been to) and come back.
type Row = { label: string; value: string; cycle?: string[]; hot?: boolean };
type Props = { rows: Row[]; width?: number; caption?: string };

const ABC = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/–.·&";
const fit = (v: string, n: number) => v.toUpperCase().padEnd(n, " ").slice(0, n).split("");
const idx = (c: string) => Math.max(0, ABC.indexOf(c));

export function Flipboard({ rows, width = 16, caption }: Props) {
  const [grid, setGrid] = useState(() => rows.map((r) => fit(r.value, width)));
  const [flips, setFlips] = useState(() => rows.map(() => Array<number>(width).fill(0)));
  const root = useRef<HTMLDivElement>(null);
  const cur = useRef(grid);
  const want = useRef(rows.map((r) => fit(r.value, width)));
  const flipN = useRef(rows.map(() => Array<number>(width).fill(0)));

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    let hold: ReturnType<typeof setTimeout> | undefined;
    let visible = false;
    let started = false;
    const delay = rows.map(() => Array<number>(width).fill(0));
    const cycleRow = rows.findIndex((r) => r.cycle?.length);
    const seq = cycleRow >= 0 ? [...(rows[cycleRow].cycle ?? []), rows[cycleRow].value] : [];
    let step = seq.length - 1;

    // send a row (or every row) to new text, with a ripple across the columns
    const aim = (r: number | null, text?: string, scramble = 0) => {
      cur.current = cur.current.map((row) => [...row]);
      rows.forEach((row, ri) => {
        if (r !== null && ri !== r) return;
        want.current[ri] = fit(text ?? row.value, width);
        for (let c = 0; c < width; c++) {
          delay[ri][c] = Math.round(c * 0.9 + ri * 2);
          if (scramble) {
            // start a few letters back so each flap visibly runs up to its letter
            const t = idx(want.current[ri][c]);
            cur.current[ri][c] = ABC[(t - 4 - Math.floor(Math.random() * scramble) + ABC.length * 4) % ABC.length];
          }
        }
      });
      run();
    };
    const tick = () => {
      let moving = false;
      const next = cur.current.map((row) => [...row]);
      for (let r = 0; r < next.length; r++) {
        for (let c = 0; c < width; c++) {
          if (delay[r][c] > 0) { delay[r][c]--; moving = true; continue; }
          if (next[r][c] !== want.current[r][c]) {
            next[r][c] = ABC[(idx(next[r][c]) + 1) % ABC.length];
            flipN.current[r][c]++;
            moving = true;
          }
        }
      }
      cur.current = next;
      setGrid(next);
      setFlips(flipN.current.map((row) => [...row]));
      if (!moving) { clearInterval(timer); timer = undefined; schedule(); }
    };
    const run = () => { if (!timer) timer = setInterval(tick, 62); };
    const schedule = () => {
      clearTimeout(hold);
      if (cycleRow < 0 || !visible) return;
      const last = step === seq.length - 1;
      hold = setTimeout(() => {
        step = (step + 1) % seq.length;
        aim(cycleRow, seq[step]);
      }, last ? 5200 : 1900);
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !started) { started = true; aim(null, undefined, 10); }
      else if (visible && !timer) schedule();
      else if (!visible) clearTimeout(hold);
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(timer); clearTimeout(hold); };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- set up once; rows are static
  }, []);

  return (
    <div className={s.board} ref={root} style={{ "--cols": width } as React.CSSProperties}>
      <dl className={s.sr}>
        {rows.map((r) => (
          <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>
        ))}
      </dl>
      <div className={s.boardRows} aria-hidden>
        {rows.map((r, ri) => (
          <div key={r.label} className={`${s.boardRow} ${r.hot ? s.boardHot : ""}`}>
            <span className={s.boardLabel}>{r.label}</span>
            <span className={s.flaps}>
              {grid[ri].map((ch, c) => (
                <span key={c} className={s.flap}>
                  <span key={flips[ri][c]} className={s.flapCh}>{ch === " " ? " " : ch}</span>
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
      {caption && <p className={s.boardCap} aria-hidden>{caption}</p>}
    </div>
  );
}
