"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { exhibits, chapterLine } from "../_data";
import { SalonWall } from "./SalonWall";
import { Walk } from "./Walk";
import { Room, type RoomState } from "./Room";
import s from "../artists.module.css";

// The whole show in one client island: the salon wall, the walk, the rooms
// and the list of works share which print (edition) of each work is up.
// Rooms are deep-linkable: /artists#tanvi-shrimali
export function Exhibition({ children }: { children?: ReactNode }) {
  const [editions, setEditions] = useState<number[]>(() => exhibits.map(() => 1));
  const [room, setRoom] = useState<RoomState>(null);
  const [closing, setClosing] = useState(false);
  const lookRef = useRef<HTMLElement | null>(null);
  const pushed = useRef(false);
  const returnTo = useRef<HTMLElement | null>(null);
  const roomRef = useRef<RoomState>(null);
  useEffect(() => { roomRef.current = room; }, [room]);

  const open = useCallback((i: number, from?: HTMLElement) => {
    const r = from?.getBoundingClientRect();
    returnTo.current = from ?? null;
    setClosing(false);
    setRoom({ i, x: r ? r.left + r.width / 2 : window.innerWidth / 2, y: r ? r.top + r.height / 2 : window.innerHeight / 2 });
    const hash = `#${exhibits[i].slug}`;
    if (window.location.hash !== hash) {
      window.history.pushState(null, "", hash);
      pushed.current = true;
    }
  }, []);

  const go = useCallback((i: number) => {
    setRoom((r) => (r ? { ...r, i } : r));
    window.history.replaceState(null, "", `#${exhibits[i].slug}`);
  }, []);

  const close = useCallback(() => {
    if (pushed.current) {
      pushed.current = false;
      window.history.back(); // popstate below starts the close
      return;
    }
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    setClosing(true);
  }, []);

  const closed = useCallback(() => {
    setRoom(null);
    setClosing(false);
    returnTo.current?.focus({ preventScroll: true });
  }, []);

  // deep links + the browser's back button
  useEffect(() => {
    const sync = () => {
      const i = exhibits.findIndex((e) => `#${e.slug}` === window.location.hash);
      if (i >= 0) {
        if (roomRef.current) setRoom({ ...roomRef.current, i });
        else setRoom({ i, x: window.innerWidth / 2, y: window.innerHeight / 2 });
      } else if (roomRef.current) setClosing(true);
    };
    const raf = requestAnimationFrame(sync);
    window.addEventListener("popstate", sync);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("popstate", sync); };
  }, []);

  const pull = useCallback((i: number) => setEditions((ed) => ed.map((n, k) => (k === i ? n + 1 : n))), []);

  return (
    <>
      <SalonWall editions={editions} lookRef={lookRef} onOpen={open} />
      <Walk editions={editions} onOpen={open} />
      {children}
      <section className={s.list} aria-labelledby="list-h">
        <header className={s.roomHead}>
          <p className={s.note}><span>04</span></p>
          <div>
            <h2 id="list-h" className={s.roomTitle}>List of works</h2>
            <p className={s.roomSub}>Every portrait on this wall is drawn by code from the artist’s name and number, in the colours of the chapter they shaped. Their own work lives on their pages.</p>
          </div>
        </header>
        <ol className={s.listRows}>
          <li className={s.listHead} aria-hidden>
            <span>No.</span><span>Artist</span><span>Work</span><span>Chapter</span><span>Collection</span>
          </li>
          {exhibits.map((e, i) => (
            <li key={e.slug} className={s.listRow}>
              <span className={s.listNo}>{e.plate}</span>
              <span className={s.listArtist}>
                <button type="button" onClick={(ev) => open(i, ev.currentTarget)}>{e.name}</button>
                <small>{e.number} · {e.role}</small>
              </span>
              <span className={s.listWork}><span><em>{e.work}</em>, ed. {editions[i]}/∞</span><small>{e.medium}</small></span>
              <span className={s.listCh}>{chapterLine(e)}</span>
              <a className={s.listIg} href={`https://www.instagram.com/${e.handle}/`} target="_blank" rel="noreferrer">@{e.handle} ↗</a>
            </li>
          ))}
        </ol>
      </section>
      <Room room={room} editions={editions} onClose={close} onGo={go} onPull={pull} closing={closing} onClosed={closed} />
    </>
  );
}
