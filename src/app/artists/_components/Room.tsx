"use client";
import { useEffect, useRef } from "react";
import { exhibits } from "../_data";
import { Art } from "./art";
import { IndexCard } from "./IndexCard";
import s from "../artists.module.css";

// A full-screen room for one artist: their work full-bleed, the index card
// pinned over it. A native <dialog> (focus trap, Esc, inert page). It opens
// as an iris from wherever you clicked. `room` stays set while it closes.
export type RoomState = { i: number; x: number; y: number } | null;

type Props = {
  room: RoomState;
  editions: number[];
  onClose: () => void;
  onGo: (i: number) => void;
  onPull: (i: number) => void;
  closing: boolean;
  onClosed: () => void;
};

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)"; // expo out

export function Room({ room, editions, onClose, onGo, onPull, closing, onClosed }: Props) {
  const dlg = useRef<HTMLDialogElement>(null);
  const isOpen = room !== null;

  // open: showModal + iris in
  useEffect(() => {
    const d = dlg.current;
    if (!d || !room || d.open) return;
    d.showModal();
    document.documentElement.dataset.roomOpen = "";
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const at = `${room.x}px ${room.y}px`;
    d.animate(
      still
        ? [{ opacity: 0 }, { opacity: 1 }]
        : [{ clipPath: `circle(0px at ${at})` }, { clipPath: `circle(150vmax at ${at})` }],
      { duration: still ? 200 : 1000, easing: EASE },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps -- open once per visit, not on every room change
  }, [isOpen]);

  // close: iris out, then actually close
  useEffect(() => {
    const d = dlg.current;
    if (!d || !closing || !d.open) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const at = room ? `${room.x}px ${room.y}px` : "50% 50%";
    const a = d.animate(
      still ? [{ opacity: 1 }, { opacity: 0 }] : [{ clipPath: `circle(150vmax at ${at})` }, { clipPath: `circle(0px at ${at})` }],
      { duration: still ? 160 : 700, easing: "cubic-bezier(0.7, 0, 0.84, 0)", fill: "forwards" },
    );
    a.onfinish = () => {
      d.close();
      a.cancel();
      delete document.documentElement.dataset.roomOpen;
      onClosed();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the origin is read once, when closing starts
  }, [closing, onClosed]);

  useEffect(() => () => { delete document.documentElement.dataset.roomOpen; }, []);

  if (!room) return <dialog ref={dlg} className={s.room} aria-label="Artist room" />;
  const i = room.i;
  const e = exhibits[i];
  const n = exhibits.length;
  const prev = (i - 1 + n) % n, next = (i + 1) % n;

  return (
    <dialog
      ref={dlg}
      className={s.room}
      aria-labelledby={`room-${e.slug}`}
      data-lenis-prevent=""
      data-art={e.art}
      onCancel={(ev) => { ev.preventDefault(); onClose(); }}
      onKeyDown={(ev) => {
        if ((ev.target as HTMLElement).closest("a")) return;
        if (ev.key === "ArrowRight") { ev.preventDefault(); onGo(next); }
        if (ev.key === "ArrowLeft") { ev.preventDefault(); onGo(prev); }
      }}
    >
      <div className={s.roomArt} key={`${e.slug}-${editions[i]}`}>
        <Art e={e} edition={editions[i]} id={`r-${e.slug}`} slice className={s.roomSvg} />
      </div>
      <div className={s.roomBar}>
        <span className={s.chip}>Room {e.room} / {String(n).padStart(2, "0")}</span>
        <button type="button" className={`${s.chip} ${s.chipInk}`} onClick={onClose} autoFocus>
          Back to the wall <kbd>Esc</kbd>
        </button>
      </div>
      <div className={s.roomBody} key={e.slug}>
        <IndexCard e={e} edition={editions[i]} big as="h2" id={`room-${e.slug}`} />
        <div className={s.roomNav}>
          <button type="button" className={s.chip} onClick={() => onPull(i)}>
            Pull print no. {editions[i] + 1}
          </button>
          <div className={s.roomPN}>
            <button type="button" className={s.chip} onClick={() => onGo(prev)} aria-label={`Previous room: ${exhibits[prev].name}`}>
              ← {exhibits[prev].name}
            </button>
            <button type="button" className={s.chip} onClick={() => onGo(next)} aria-label={`Next room: ${exhibits[next].name}`}>
              {exhibits[next].name} →
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
