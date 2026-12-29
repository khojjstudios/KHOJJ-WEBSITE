"use client";
import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Eye } from "@/components/Eye";
import { BOX, Barcode, Hand, PostBox, Postmark, Ring, StampArt, Stamper, type PostmarkText } from "./Art";
import {
  ADDRESS, CARDS, INSTAGRAM_DM, LIMITS, PO, PURPOSES, STAMPS,
  checkPostcard, replyKind, type Card, type Field, type PurposeId,
} from "./data";
import s from "./contact.module.css";

type Step = "card" | "stamp" | "write" | "send" | "sent";
type Phase = "idle" | "stamping" | "flying" | "error";
type Receipt = { tracking: string; postedAt: string };

const STEPS: { id: Exclude<Step, "sent">; no: string; label: string }[] = [
  { id: "card", no: "01", label: "Choose a postcard" },
  { id: "stamp", no: "02", label: "Choose a stamp" },
  { id: "write", no: "03", label: "Write" },
  { id: "send", no: "04", label: "Send" },
];

const EXPO = "cubic-bezier(0.16, 1, 0.3, 1)";
const QUART = "cubic-bezier(0.76, 0, 0.24, 1)";
const IST = "Asia/Kolkata";

const still = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function postmarkText(d: Date): PostmarkText {
  const day = new Intl.DateTimeFormat("en-GB", { timeZone: IST, day: "2-digit", month: "short" }).format(d).toUpperCase();
  const year = new Intl.DateTimeFormat("en-GB", { timeZone: IST, year: "numeric" }).format(d);
  const time = new Intl.DateTimeFormat("en-GB", { timeZone: IST, hour: "2-digit", minute: "2-digit", hour12: false }).format(d);
  return { day, year, time: `${time} IST` };
}

function bookedAt(iso: string) {
  const d = new Date(iso);
  const date = new Intl.DateTimeFormat("en-GB", { timeZone: IST, day: "numeric", month: "short", year: "numeric" }).format(d);
  const time = new Intl.DateTimeFormat("en-GB", { timeZone: IST, hour: "2-digit", minute: "2-digit", hour12: false }).format(d);
  return `${date} · ${time} IST`;
}

/* ── sound: synthesised, so there's nothing to download ─────────── */
let audio: AudioContext | null = null;
function ctx() {
  if (!audio) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    audio = new AC();
  }
  if (audio.state === "suspended") void audio.resume();
  return audio;
}
function noise(a: AudioContext, dur: number) {
  const buf = a.createBuffer(1, Math.ceil(a.sampleRate * dur), a.sampleRate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length) ** 2;
  const src = a.createBufferSource();
  src.buffer = buf;
  return src;
}
function thunk() {
  const a = ctx();
  if (!a) return;
  const t = a.currentTime;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(150, t);
  o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.7, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + 0.26);
  const n = noise(a, 0.06);
  const f = a.createBiquadFilter();
  f.type = "lowpass";
  f.frequency.value = 1400;
  const ng = a.createGain();
  ng.gain.value = 0.35;
  n.connect(f).connect(ng).connect(a.destination);
  n.start(t);
}
function swish() {
  const a = ctx();
  if (!a) return;
  const t = a.currentTime;
  const n = noise(a, 0.5);
  const f = a.createBiquadFilter();
  f.type = "bandpass";
  f.Q.value = 0.8;
  f.frequency.setValueAtTime(600, t);
  f.frequency.exponentialRampToValueAtTime(2800, t + 0.45);
  const g = a.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.18, t + 0.12);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
  n.connect(f).connect(g).connect(a.destination);
  n.start(t);
}

/* ── small pieces ───────────────────────────────────────────────── */

function CardFront({ c, sizes, eager }: { c: Card; sizes: string; eager?: boolean }) {
  return (
    <span className={s.front}>
      <span className={s.photo}>
        <Image src={c.src} alt="" fill sizes={sizes} style={{ objectPosition: c.focus }} loading={eager ? "eager" : "lazy"} />
      </span>
      <span className={s.caption}>
        <span className={s.greet}><i>{c.greet}</i> {c.place}</span>
        <span className={s.capMeta}>{c.city} · No.&nbsp;{c.no}</span>
      </span>
    </span>
  );
}

/** Clone a node into a fixed overlay and fly it from one rect to another. */
function fly(node: Element, from: DOMRect, to: DOMRect, opts: { duration: number; className: string; rotate?: number }) {
  const ghost = document.createElement("div");
  ghost.className = opts.className;
  Object.assign(ghost.style, { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px` });
  const clone = node.cloneNode(true) as HTMLElement;
  clone.removeAttribute("id");
  ghost.appendChild(clone);
  (document.querySelector("[data-po-root]") ?? document.body).appendChild(ghost);
  const dx = from.left - to.left, dy = from.top - to.top, k = from.width / to.width;
  const lift = Math.min(120, Math.hypot(dx, dy) * 0.18);
  const anim = ghost.animate(
    [
      { transform: `translate(${dx}px, ${dy}px) scale(${k})` },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - lift}px) scale(${(k + 1) / 2 + 0.04}) rotate(${opts.rotate ?? 0}deg)`, offset: 0.55 },
      { transform: "none" },
    ],
    { duration: opts.duration, easing: EXPO },
  );
  return anim.finished.then(() => ghost.remove(), () => ghost.remove());
}

/* ── the counter ────────────────────────────────────────────────── */

export function PostOffice() {
  const [step, setStep] = useState<Step>("card");
  const [cardId, setCardId] = useState<string | null>(null);
  const [stampId, setStampId] = useState<string | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [reply, setReply] = useState("");
  const [trap, setTrap] = useState("");
  const [purposes, setPurposes] = useState<PurposeId[]>([]);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [phase, setPhase] = useState<Phase>("idle");
  const [postmark, setPostmark] = useState<PostmarkText | null>(null);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [status, setStatus] = useState("");
  const [sound, setSound] = useState(false);
  const [peek, setPeek] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [inFlight, setInFlight] = useState<string | null>(null);

  const stage = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLDivElement>(null);
  const bench = useRef<HTMLDivElement>(null);
  const stampBox = useRef<HTMLDivElement>(null);
  const pmRef = useRef<HTMLDivElement>(null);
  const stamper = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLSpanElement>(null);
  const pinch = useRef<HTMLSpanElement>(null);
  const handRef = useRef<HTMLSpanElement>(null);
  const emblem = useRef<SVGGElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const receiptHead = useRef<HTMLHeadingElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const replyRef = useRef<HTMLInputElement>(null);
  const pendingCard = useRef<{ node: Element; rect: DOMRect } | null>(null);
  const focusNext = useRef(false);
  const dragged = useRef(false);

  const card = CARDS.find((c) => c.id === cardId) ?? null;
  const stamp = STAMPS.find((x) => x.id === stampId) ?? null;
  const busy = phase === "stamping" || phase === "flying";
  const shownStamp = STAMPS.find((x) => x.id === (peek ?? stampId)) ?? null;

  const goto = useCallback((next: Step, focus = true) => {
    focusNext.current = focus;
    setStep(next);
  }, []);

  // dev aid + sound preference: ?step=stamp|write|send|sent preselects the counter
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try { if (localStorage.getItem("khojj-po-sound") === "on") setSound(true); } catch { /* private mode */ }
      const q = new URLSearchParams(window.location.search).get("step");
      if (!q || !["stamp", "write", "send", "sent"].includes(q)) return;
      setCardId(CARDS[0].id);
      setFlipped(true);
      if (q !== "stamp") setStampId("lamp");
      if (q === "send" || q === "sent") {
        setMessage("Dear Khojj,\nWe ate with our hands at Elsewhere and haven’t stopped talking about the prawns. Save us two seats at the next table?\nWith love from Indiranagar.");
        setName("Asha & Dev");
        setReply("@ashaanddev");
        setPurposes(["seats", "hi"]);
      }
      if (q === "sent") {
        const now = new Date();
        setPostmark(postmarkText(now));
        setReceipt({ tracking: "KHJ-2611-DEMO", postedAt: now.toISOString() });
      }
      goto(q as Step, false);
    });
    return () => cancelAnimationFrame(id);
  }, [goto]);

  // move focus to the new step's heading (keyboard + screen readers follow along)
  useEffect(() => {
    if (!focusNext.current) return;
    focusNext.current = false;
    const el = step === "sent" ? receiptHead.current : heading.current;
    el?.focus({ preventScroll: true });
    const top = stage.current?.getBoundingClientRect().top ?? 0;
    if (top < 60) counter.current?.scrollIntoView({ behavior: still() ? "auto" : "smooth", block: "start" });
  }, [step]);

  // the chosen card lifts off its tile and lands on the counter, then turns over
  useLayoutEffect(() => {
    const p = pendingCard.current;
    const target = bench.current;
    if (!p || !target || step === "card") return;
    pendingCard.current = null;
    const to = target.getBoundingClientRect();
    target.style.visibility = "hidden";
    let alive = true;
    fly(p.node, p.rect, to, { duration: 950, className: s.ghostCard, rotate: -3 }).then(() => {
      target.style.visibility = "";
      if (alive) requestAnimationFrame(() => setFlipped(true));
    });
    return () => { alive = false; target.style.visibility = ""; };
  }, [step, cardId]);

  const toggleSound = () => {
    const next = !sound;
    setSound(next);
    if (next) { ctx(); }
    try { localStorage.setItem("khojj-po-sound", next ? "on" : "off"); } catch { /* ignore */ }
  };

  /* 01 · postcard */
  const chooseCard = (id: string, btn: HTMLElement) => {
    const node = btn.querySelector("[data-card]");
    if (node && !still()) pendingCard.current = { node, rect: node.getBoundingClientRect() };
    setCardId(id);
    setFlipped(still());
    setStatus(`Postcard No. ${CARDS.find((c) => c.id === id)?.no} chosen.`);
    goto(stampId ? "write" : "stamp");
  };

  /* 02 · stamp */
  const affix = (id: string, from: DOMRect | null, node: Element | null) => {
    const target = stampBox.current?.getBoundingClientRect();
    const done = () => {
      setStampId(id);
      setInFlight(null);
      setErrors((e) => ({ ...e, stamp: undefined }));
      const st = STAMPS.find((x) => x.id === id);
      setStatus(`${st?.value} ${st?.name} stamp stuck on.`);
      if (step === "stamp") setTimeout(() => goto("write"), still() ? 0 : 520);
    };
    if (!from || !node || !target || still()) return done();
    setInFlight(id);
    const to = new DOMRect(target.left + target.width * 0.08, target.top + target.height * 0.07, target.width * 0.84, target.width * 0.84 * 1.25);
    fly(node, from, to, { duration: 720, className: s.ghostStamp, rotate: 8 }).then(done);
  };

  const onStampDown = (e: React.PointerEvent<HTMLButtonElement>, id: string) => {
    if (e.button !== 0 || busy || e.pointerType === "touch") return;
    const btn = e.currentTarget;
    const art = btn.querySelector("svg");
    if (!art) return;
    const start = { x: e.clientX, y: e.clientY };
    const r0 = art.getBoundingClientRect();
    let ghost: HTMLDivElement | null = null;
    let over = false;
    dragged.current = false;
    const hit = (x: number, y: number) => {
      const b = stampBox.current?.getBoundingClientRect();
      if (!b) return false;
      const m = 28;
      return x > b.left - m && x < b.right + m && y > b.top - m && y < b.bottom + m;
    };
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - start.x, dy = ev.clientY - start.y;
      if (!ghost && Math.hypot(dx, dy) > 6) {
        dragged.current = true;
        ghost = document.createElement("div");
        ghost.className = s.dragStamp;
        Object.assign(ghost.style, { left: `${r0.left}px`, top: `${r0.top}px`, width: `${r0.width}px`, height: `${r0.height}px` });
        ghost.appendChild(art.cloneNode(true));
        (document.querySelector("[data-po-root]") ?? document.body).appendChild(ghost);
        setInFlight(id);
      }
      if (ghost) {
        ghost.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.max(-12, Math.min(12, dx * 0.03))}deg) scale(1.12)`;
        const o = hit(ev.clientX, ev.clientY);
        if (o !== over) { over = o; setDragOver(o); }
      }
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      setDragOver(false);
      if (!ghost) return;
      const g = ghost;
      const from = g.getBoundingClientRect();
      g.remove();
      if (over) affix(id, from, art);
      else fly(art, from, r0, { duration: 500, className: s.ghostStamp }).then(() => setInFlight(null));
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const onStampClick = (e: React.MouseEvent<HTMLButtonElement>, id: string) => {
    if (dragged.current) { dragged.current = false; return; }
    if (busy || inFlight) return;
    const art = e.currentTarget.querySelector("svg");
    affix(id, art?.getBoundingClientRect() ?? null, art);
  };

  /* 03 · write */
  const validate = (fields: Field[]) => {
    const r = checkPostcard({ card: cardId, stamp: stampId, message, name, reply, purposes });
    const errs = r.ok ? {} : r.errors;
    const picked: Partial<Record<Field, string>> = {};
    for (const f of fields) if (errs[f]) picked[f] = errs[f];
    setErrors(picked);
    return picked;
  };

  const toSend = () => {
    const errs = validate(["card", "stamp", "message", "name", "reply"]);
    if (errs.card) return goto("card");
    if (errs.stamp) return goto("stamp");
    const first = errs.message ? msgRef.current : errs.name ? nameRef.current : errs.reply ? replyRef.current : null;
    if (first) {
      setStatus("A few lines are missing on the card.");
      first.focus();
      return;
    }
    goto("send");
  };

  /* 04 · send */
  const send = async () => {
    if (busy) return;
    const errs = validate(["card", "stamp", "message", "name", "reply", "purposes"]);
    if (Object.keys(errs).length) { goto("write"); return; }
    const reduce = still();
    setPhase("stamping");
    setStatus("Postmarking your postcard.");
    const req = fetch("/api/postcard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ card: cardId, stamp: stampId, message, name, reply, purposes, website: trap }),
    })
      .then(async (r) => ({ ok: r.ok, body: (await r.json().catch(() => ({}))) as { tracking?: string; postedAt?: string; error?: string; errors?: Partial<Record<Field, string>> } }))
      .catch(() => ({ ok: false, body: { error: undefined } as { tracking?: string; postedAt?: string; error?: string; errors?: Partial<Record<Field, string>> } }));

    setPostmark(postmarkText(new Date()));
    await new Promise((r) => requestAnimationFrame(() => r(null)));
    await stampDown(reduce);

    const res = await req;
    if (!res.ok || !res.body.tracking) {
      setPhase("error");
      setPostmark(null);
      if (res.body.errors) setErrors(res.body.errors);
      setStatus(res.body.error || "The post office is closed for a moment. Try again, or message us on Instagram.");
      return;
    }
    setPhase("flying");
    setStatus("Posting it into the box.");
    if (!reduce) await dropInBox();
    setReceipt({ tracking: res.body.tracking, postedAt: res.body.postedAt || new Date().toISOString() });
    setPhase("idle");
    setStatus(`Posted. Your tracking number is ${res.body.tracking}. We read every one.`);
    goto("sent");
  };

  const blink = () => {
    const g = emblem.current;
    if (!g) return;
    g.classList.remove(s.blink);
    void g.getBoundingClientRect();
    g.classList.add(s.blink);
  };

  async function stampDown(reduce: boolean) {
    const pm = pmRef.current, st = stamper.current, box = stampBox.current;
    if (!pm) return;
    if (reduce || !st || !box) {
      pm.style.opacity = "1";
      if (sound) thunk();
      return;
    }
    const r = pm.getBoundingClientRect();
    const cx = r.left + r.width * (80 / 380), cy = r.top + r.height * 0.5;
    Object.assign(st.style, { left: `${cx}px`, top: `${cy}px`, display: "block" });
    const base = "translate(-50%, -96%)";
    await st.animate(
      [
        { transform: `${base} translateY(-190px) rotate(-6deg)`, opacity: 0 },
        { transform: `${base} translateY(-70px) rotate(-2deg)`, opacity: 1, offset: 0.62 },
        { transform: `${base} translateY(0) rotate(0deg)`, opacity: 1 },
      ],
      { duration: 520, easing: "cubic-bezier(0.55, 0, 0.9, 0.4)", fill: "forwards" },
    ).finished;
    // contact
    if (sound) thunk();
    blink();
    pm.animate(
      [
        { opacity: 0, transform: "scale(1.08) rotate(-12deg)", filter: "blur(1px)" },
        { opacity: 1, transform: "scale(1) rotate(-9deg)", filter: "blur(0)" },
      ],
      { duration: 120, easing: "ease-out", fill: "forwards" },
    );
    bench.current?.animate(
      [{ transform: "none" }, { transform: "translateY(4px) scale(0.994)" }, { transform: "none" }],
      { duration: 260, easing: QUART },
    );
    await st.animate(
      [
        { transform: `${base} translateY(0)`, opacity: 1 },
        { transform: `${base} translateY(2px) scaleY(0.985)`, opacity: 1, offset: 0.15 },
        { transform: `${base} translateY(-210px) rotate(4deg)`, opacity: 0 },
      ],
      { duration: 640, delay: 110, easing: EXPO, fill: "forwards" },
    ).finished;
    st.style.display = "none";
    await wait(260);
  }

  async function dropInBox() {
    const el = bench.current, sl = slot.current, pc = pinch.current, bx = boxRef.current;
    if (!el || !sl || !bx) return;
    const bRect = bx.getBoundingClientRect();
    const cRect = el.getBoundingClientRect();
    const vh = window.innerHeight, head = 72;
    if (bRect.top < head || bRect.bottom > vh - 16) {
      const top = Math.min(bRect.top, cRect.top), bottom = Math.max(bRect.bottom, cRect.bottom);
      const dy = bottom - top < vh - head - 16
        ? top - head - (vh - head - 16 - (bottom - top)) / 2
        : Math.max(bRect.bottom - (vh - 16), Math.min(0, bRect.top - head));
      window.scrollBy({ top: dy, behavior: "smooth" });
      await wait(700);
    }
    const c = el.getBoundingClientRect();
    const sr = sl.getBoundingClientRect();
    const p = pc?.getBoundingClientRect();
    const pinchY = p ? p.top : sr.top - 50;
    const gap = Math.max(24, sr.top - pinchY - 4);
    const k = Math.min(gap / c.height, (sr.width * 0.9) / c.width);
    const h = c.height * k;
    const cx = c.left + c.width / 2, cy = c.top + c.height / 2;
    const tx = sr.left + sr.width / 2 - cx;
    const ty = sr.top - 3 - h / 2 - cy;
    const arc = Math.min(-90, ty * 0.5 - 140);
    if (sound) swish();
    const hand = handRef.current;
    let reach: Animation | null = null;
    if (hand && p) {
      const hx = sr.left + sr.width / 2 - (p.left + p.width / 2);
      const hy = sr.top - 3 - h - p.top + 2;
      reach = hand.animate(
        [{ transform: "none" }, { transform: "none", offset: 0.35 }, { transform: `translate(${hx}px, ${hy}px)` }],
        { duration: 1250, easing: QUART, fill: "forwards" },
      );
    }
    await el.animate(
      [
        { transform: "none", offset: 0 },
        { transform: "translate(0, -14px) scale(1.015) rotate(-1.5deg)", offset: 0.14 },
        { transform: `translate(${tx * 0.55}px, ${arc}px) scale(${(1 + k) / 2.2}) rotate(-7deg)`, offset: 0.55 },
        { transform: `translate(${tx}px, ${ty}px) scale(${k}) rotate(0deg)`, offset: 1 },
      ],
      { duration: 1250, easing: QUART, fill: "forwards" },
    ).finished;
    await wait(200);
    await el.animate(
      [
        { transform: `translate(${tx}px, ${ty}px) scale(${k})` },
        { transform: `translate(${tx}px, ${ty + h + 10}px) scale(${k})` },
      ],
      { duration: 380, easing: "cubic-bezier(0.5, 0, 0.75, 0)", fill: "forwards" },
    ).finished;
    if (hand && reach) {
      const held = getComputedStyle(hand).transform;
      reach.cancel();
      hand.animate(
        [{ transform: held }, { transform: `${held} translate(4px, -26px) rotate(5deg)`, offset: 0.3 }, { transform: "none" }],
        { duration: 1400, easing: EXPO },
      );
    }
    if (sound) thunk();
    blink();
    bx.animate([{ transform: "none" }, { transform: "translateY(2px) scaleY(0.992)" }, { transform: "none" }], { duration: 320, easing: QUART });
    await wait(420);
  }

  const reset = () => {
    setMessage(""); setName(""); setReply(""); setPurposes([]); setTrap("");
    setStampId(null); setCardId(null); setFlipped(false); setPostmark(null); setReceipt(null); setErrors({}); setPhase("idle");
    setStatus("A fresh postcard. Choose a picture.");
    goto("card");
  };

  const reachable = (id: Step) => {
    if (busy || step === "sent") return false;
    if (id === "card") return true;
    if (id === "stamp") return !!cardId;
    if (id === "write") return !!cardId && !!stampId;
    return !!cardId && !!stampId && message.trim().length > 1 && !!name.trim() && !!replyKind(reply);
  };
  const idx = STEPS.findIndex((x) => x.id === step);
  const replyAs = replyKind(reply);

  /* ── render ─────────────────────────────────────────────────── */

  const back = card && (
    <div className={s.back}>
      <div className={s.backHead}>
        <p className={s.print}>Post card <span lang="hi">पोस्ट कार्ड</span></p>
        <p className={s.blurb}><span>No. {card.no}</span> {card.blurb}</p>
      </div>

      <div className={s.msgCol}>
        <label htmlFor="po-msg" className={s.fieldLabel}>Message</label>
        <textarea
          id="po-msg" ref={msgRef} className={s.msg} value={message} maxLength={LIMITS.message} data-lenis-prevent
          placeholder={"Dear Khojj,\n…"} readOnly={busy}
          onChange={(e) => { setMessage(e.target.value); if (errors.message) setErrors((x) => ({ ...x, message: undefined })); }}
          onFocus={() => { if (step === "stamp" && stampId) goto("write", false); }}
          aria-invalid={!!errors.message} aria-describedby={errors.message ? "po-msg-err" : "po-msg-count"}
        />
        <p className={s.count} id="po-msg-count">{message.length} / {LIMITS.message}</p>
        {errors.message && <p className={s.err} id="po-msg-err">{errors.message}</p>}
        <div className={s.from}>
          <label className={s.line}>
            <span className={s.fieldLabel}>From</span>
            <input
              ref={nameRef} value={name} maxLength={LIMITS.name} autoComplete="name" placeholder="your name" readOnly={busy}
              onChange={(e) => { setName(e.target.value); if (errors.name) setErrors((x) => ({ ...x, name: undefined })); }}
              aria-invalid={!!errors.name} aria-describedby={errors.name ? "po-name-err" : undefined}
            />
          </label>
          {errors.name && <p className={s.err} id="po-name-err">{errors.name}</p>}
          <label className={s.line}>
            <span className={s.fieldLabel}>Reply to</span>
            <input
              ref={replyRef} value={reply} maxLength={LIMITS.reply} inputMode="email" autoCapitalize="off" autoCorrect="off" spellCheck={false}
              placeholder="email or @instagram" readOnly={busy}
              onChange={(e) => { setReply(e.target.value); if (errors.reply) setErrors((x) => ({ ...x, reply: undefined })); }}
              aria-invalid={!!errors.reply} aria-describedby={errors.reply ? "po-reply-err" : "po-reply-hint"}
            />
            <span className={s.kind} id="po-reply-hint">{replyAs === "email" ? "email" : replyAs === "instagram" ? "instagram" : ""}</span>
          </label>
          {errors.reply && <p className={s.err} id="po-reply-err">{errors.reply}</p>}
          <label className={s.trap} aria-hidden>
            Website <input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
          </label>
        </div>
      </div>

      <div className={s.divider} aria-hidden><span>KHOJJ PICTURE POSTCARD · SERIES ELSEWHERE · No. {card.no}</span></div>

      <div className={s.stampCell}>
        <div ref={stampBox} className={s.stampBox} data-over={dragOver || undefined} data-empty={!stamp || undefined}>
          {stamp && inFlight !== stamp.id ? (
            <button
              type="button" className={s.affixed} onClick={() => goto("stamp")} disabled={busy || step === "sent"}
              aria-label={`Stamp: ${stamp.value} ${stamp.name}. Change stamp`}
            >
              <StampArt s={stamp} />
            </button>
          ) : (
            <span className={s.affixHint} aria-hidden>Affix<br />stamp<br />here<small lang="hi">टिकट</small></span>
          )}
          {postmark && (
            <div ref={pmRef} className={s.postmark} style={phase === "stamping" && !still() ? { opacity: 0 } : undefined}>
              <Postmark t={postmark} city={PO.city} pin={PO.pin} name={PO.name} />
            </div>
          )}
        </div>
      </div>

      <div className={s.addrCol}>
        <p className={s.to}>To,</p>
        <address className={s.addr} aria-label={`Addressed to ${ADDRESS.join(" ")}`}>
          {ADDRESS.map((l) => <span key={l}>{l}</span>)}
        </address>
        <p className={s.pin} aria-label="PIN code: none. We move around.">
          <span>PIN</span>
          {Array.from({ length: 6 }, (_, i) => <i key={i}>?</i>)}
        </p>
      </div>
    </div>
  );

  return (
    <div ref={counter} className={s.counter} data-step={step} data-phase={phase} data-po-root="">
      {/* the counter-window header: hairline, numbered steps, a quiet sound switch */}
      <div className={s.window}>
        <p className={s.windowName}>
          <span>{step === "sent" ? "Posted" : `Step ${STEPS[idx]?.no ?? "04"} / 04`}</span>
          <span className={s.quiet}>{step === "sent" ? "Registered" : STEPS[idx]?.label}</span>
        </p>
        <nav aria-label="Steps" className={s.rail}>
          <ol>
            {STEPS.map((x, i) => {
              const on = x.id === step;
              const done = step === "sent" || i < idx;
              return (
                <li key={x.id}>
                  <button
                    type="button" className={s.railBtn} aria-current={on ? "step" : undefined} data-done={done || undefined}
                    disabled={!reachable(x.id) || on} onClick={() => (x.id === "send" ? toSend() : goto(x.id))}
                  >
                    <span className={s.railDot} aria-hidden />
                    <span className={s.railNo}>{x.no}</span>
                    <span className={s.railLabel}>{x.label}</span>
                    {done && <span className={s.railTick} aria-label="done">✓</span>}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
        <button type="button" className={s.sound} aria-pressed={sound} onClick={toggleSound}>
          <span aria-hidden className={s.soundDash} />Sound {sound ? "on" : "off"}
        </button>
      </div>

      <div ref={stage} className={s.stage} data-step={step}>
        {/* 01 · the rack */}
        {step === "card" && (
          <section className={s.rack} aria-labelledby="po-h">
            <div className={s.note}>
              <span className={s.noteNo}>01</span>
              <h2 id="po-h" ref={heading} tabIndex={-1} className={s.noteTitle}>Choose a postcard</h2>
              <p className={s.small}>Six pictures from the Elsewhere table,<br />printed as picture postcards. Pick one<br />and we’ll turn it over for you to write on.</p>
            </div>
            <ul className={s.tiles}>
              {CARDS.map((c, i) => (
                <li key={c.id} className={s.tileItem} style={{ "--i": i } as React.CSSProperties}>
                  <button
                    type="button" className={s.tile} aria-pressed={cardId === c.id}
                    onClick={(e) => chooseCard(c.id, e.currentTarget)}
                    aria-label={`Postcard No. ${c.no}: ${c.title}. ${c.greet} ${c.place}, ${c.city}`}
                  >
                    <span className={s.specimen} style={{ "--tilt": `${[-4, 2.5, -1.5, 3.5, -2.5, 1.8][i]}deg` } as React.CSSProperties}>
                      <span className={s.card} data-card="">
                        <CardFront c={c} sizes="(max-width: 699px) 80vw, 560px" eager={i < 3} />
                      </span>
                    </span>
                    {cardId === c.id && <span className={s.chosen}>On the counter</span>}
                  </button>
                  <p className={s.tileCap}><span className={s.capNo}>No. {c.no}</span> {c.title}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 02–04 · the card on the counter */}
        {card && step !== "card" && step !== "sent" && (
          <div className={s.benchCol}>
            <div className={s.bench}>
              <div ref={bench} className={s.cardWrap}>
                <div className={s.flipper} data-flipped={flipped || undefined}>
                  <div className={`${s.face} ${s.faceFront}`} inert={flipped}>
                    <span className={s.card}><CardFront c={card} sizes="(max-width: 699px) 92vw, 820px" eager /></span>
                  </div>
                  <div className={`${s.face} ${s.faceBack}`} inert={!flipped}>
                    <div className={s.card}>{back}</div>
                  </div>
                </div>
              </div>
            </div>
            <p className={s.benchBar}>
              <span><span className={s.capNo}>No. {card.no}</span> {card.title}</span>
              <button type="button" className={s.textBtn} onClick={() => setFlipped((f) => !f)} disabled={busy}>
                {flipped ? "Turn over to the picture" : "Turn over to write"} <span aria-hidden>↺</span>
              </button>
            </p>
          </div>
        )}

        {step === "sent" && receipt && card && stamp && (
          <div className={s.benchCol}>
            <div className={`${s.bench} ${s.receiptBench}`}>
              <article className={s.receipt} aria-labelledby="po-receipt-h">
                <div className={s.rStub} aria-hidden>
                  <span className={s.rStubHead}>Counterfoil <span lang="hi">प्रतिपर्ण</span></span>
                  <span className={s.rStubNo}>{receipt.tracking}</span>
                  <span className={s.rStubFoot}>Retain for reference</span>
                </div>
                <div className={s.rMain}>
                  <header className={s.rHead}>
                    <p className={s.rOrg}>
                      <span className={s.rSign}>KHOJJ P.O.</span>
                      <span>{PO.city} · {PO.pin}<br />Counter 01</span>
                    </p>
                    <h2 id="po-receipt-h" ref={receiptHead} tabIndex={-1}>
                      Registered post · Acknowledgement <span lang="hi">रजिस्ट्री पावती</span>
                    </h2>
                  </header>
                  <div className={s.rTrack}>
                    <p className={s.rLabel}>Article No. <span lang="hi">वस्तु सं.</span></p>
                    <p className={s.rNo}>{receipt.tracking}</p>
                    <Barcode code={receipt.tracking} className={s.barcode} />
                  </div>
                  <dl className={s.rRows}>
                    <div><dt>Booked</dt><dd>{bookedAt(receipt.postedAt)}</dd></div>
                    <div><dt>Article</dt><dd>Picture postcard No. {card.no}, “{card.title}”</dd></div>
                    <div><dt>Postage</dt><dd>{stamp.value} · {stamp.name} (commemorative)</dd></div>
                    <div><dt>From</dt><dd>{name}{reply ? ` · ${reply}` : ""}</dd></div>
                    <div><dt>To</dt><dd>{ADDRESS.join(" ").replace(/\.$/, "")}</dd></div>
                    {purposes.length > 0 && <div><dt>Re</dt><dd>{purposes.map((p) => PURPOSES.find((x) => x.id === p)?.label).join(" · ")}</dd></div>}
                  </dl>
                  <div className={s.rFoot}>
                    <p className={s.rLine}>Your postcard is on its way.<br /><em>We read every one.</em></p>
                    <div className={s.rStamp} aria-hidden>
                      <StampArt s={stamp} />
                      {postmark && <Postmark t={postmark} city={PO.city} pin={PO.pin} name={PO.name} className={s.rPm} />}
                    </div>
                  </div>
                  <p className={s.rSig} aria-hidden><span>Signature of postmaster</span><span className={s.rSigEye} /></p>
                </div>
              </article>
              <p className={s.rActions}>
                <button type="button" className={s.btn} onClick={reset}>Send another <span aria-hidden>→</span></button>
                <a href={INSTAGRAM_DM} target="_blank" rel="noreferrer" className={s.textLink}>or message us on Instagram ↗</a>
              </p>
            </div>
          </div>
        )}

        {/* the side of the counter: notes, stamps, the form, the box */}
        {step !== "card" && (
          <aside className={s.panel} aria-labelledby={step === "sent" ? undefined : "po-h"}>
            {step === "stamp" && (
              <>
                <div className={s.note}>
                  <span className={s.noteNo}>02</span>
                  <h2 id="po-h" ref={heading} tabIndex={-1} className={s.noteTitle}>Choose a stamp</h2>
                  <p className={s.small}>Eight original issues from the KHOJJ<br />commemorative album. Drag one onto<br />the card, or press it to stick it on.</p>
                </div>
                <p className={s.albumHead} aria-hidden><span>KHOJJ P.O. · Commemorative issue · 2026</span><span lang="hi">स्मारक डाक टिकट</span></p>
                <ul className={s.sheet} aria-label="Stamps">
                  {STAMPS.map((x) => (
                    <li key={x.id}>
                      <button
                        type="button" className={s.stampTile} aria-pressed={stampId === x.id}
                        data-away={inFlight === x.id || undefined}
                        onPointerDown={(e) => onStampDown(e, x.id)} onClick={(e) => onStampClick(e, x.id)}
                        onMouseEnter={() => setPeek(x.id)} onMouseLeave={() => setPeek(null)}
                        onFocus={() => setPeek(x.id)} onBlur={() => setPeek(null)}
                        aria-label={`${x.value} ${x.name}. ${x.note}`}
                      >
                        <StampArt s={x} />
                      </button>
                      <p className={s.stampCap}><span>{x.value}</span> {x.name}</p>
                    </li>
                  ))}
                </ul>
                <p className={s.peek} aria-hidden>
                  {shownStamp ? <><span className={s.capNo}>{shownStamp.value}</span> <em>{shownStamp.name}.</em> {shownStamp.note}</> : <span className={s.quiet}>Hover or focus a stamp to read about it.</span>}
                </p>
              </>
            )}

            {step === "write" && (
              <>
                <div className={s.note}>
                  <span className={s.noteNo}>03</span>
                  <h2 id="po-h" ref={heading} tabIndex={-1} className={s.noteTitle}>Write</h2>
                  <p className={s.small}>Say what’s on your mind.<br />Sign it, and leave us a way<br />to write back.</p>
                </div>
                <fieldset className={s.form}>
                  <legend className={s.formHead}>
                    <span className={s.formNo}>Form KH-3</span>
                    <span className={s.formTitle}>Nature of correspondence <span lang="hi">पत्राचार का प्रकार</span></span>
                  </legend>
                  <p className={s.formHint}>Tick (✓) whichever applies. <span lang="hi">जो लागू हो उस पर ✓ करें</span></p>
                  <ul>
                    {PURPOSES.map((p, i) => {
                      const on = purposes.includes(p.id);
                      return (
                        <li key={p.id}>
                          <label className={s.tick}>
                            <input
                              type="checkbox" checked={on}
                              onChange={() => setPurposes((xs) => (on ? xs.filter((y) => y !== p.id) : [...xs, p.id]))}
                            />
                            <span className={s.tickBox} aria-hidden>
                              <svg viewBox="0 0 24 24"><path pathLength={1} d="M4 13 C6 14.5 8 17 9.5 19.5 C12 13 16 7.5 21 3.5" /></svg>
                            </span>
                            <span className={s.tickNo} aria-hidden>{String.fromCharCode(97 + i)}.</span>
                            <span>{p.label}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                  <p className={s.formFoot} aria-hidden><span>For office use only</span><span>Sl. No. 0261</span></p>
                </fieldset>
                <div className={s.actions}>
                  <button type="button" className={s.btn} onClick={toSend}>Ready to post <span aria-hidden>→</span></button>
                </div>
              </>
            )}

            {(step === "send" || step === "sent") && (
              <div className={s.sendGrid}>
                <div className={`${s.note} ${s.sendNote}`}>
                    <span className={s.noteNo}>{step === "sent" ? "05" : "04"}</span>
                    {step === "sent" ? (
                      <p className={s.noteTitle}>In the box</p>
                    ) : (
                      <h2 id="po-h" ref={heading} tabIndex={-1} className={s.noteTitle}>Send</h2>
                    )}
                    {step === "sent" ? (
                      <p className={s.small}>Clearance is at 7 pm,<br />around dinner time.<br />The postmaster has seen it.</p>
                    ) : (
                      <p className={s.small}>Check the card once more.<br />We’ll postmark it, then drop it<br />in the box for you.</p>
                    )}
                </div>
                <div className={s.sendText}>
                  {step === "send" && stamp && card && (
                    <>
                      <dl className={s.summary}>
                        <div><dt>Article</dt><dd>Postcard No. {card.no}</dd></div>
                        <div><dt>Postage</dt><dd>{stamp.value} {stamp.name}</dd></div>
                        <div><dt>From</dt><dd>{name || "—"}</dd></div>
                        <div><dt>To</dt><dd>KHOJJ, c/o The Search</dd></div>
                      </dl>
                      <div className={s.actions}>
                        <button type="button" className={s.btn} onClick={send} disabled={busy} aria-describedby="po-status">
                          {phase === "stamping" ? "Postmarking…" : phase === "flying" ? "Posting…" : "Postmark & post"} <span aria-hidden>→</span>
                        </button>
                        <button type="button" className={s.textBtn} onClick={() => goto("write")} disabled={busy}>Back to the card</button>
                      </div>
                      {phase === "error" && (
                        <p className={s.err} role="alert">
                          {status} <a href={INSTAGRAM_DM} target="_blank" rel="noreferrer">Message us on Instagram ↗</a>
                        </p>
                      )}
                    </>
                  )}
                </div>
                <div className={s.boxCell}>
                  <div ref={boxRef} className={s.box}>
                    <PostBox className={s.boxUnder} emblemRef={emblem} />
                    <div className={s.boxOver} aria-hidden><PostBox /></div>
                    <span
                      ref={slot} className={s.slot} aria-hidden
                      style={{ left: `${(BOX.slot.x / BOX.w) * 100}%`, top: `${(BOX.slot.y / BOX.h) * 100}%`, width: `${(BOX.slot.w / BOX.w) * 100}%`, height: `${(BOX.slot.h / BOX.h) * 100}%` }}
                    />
                    <span ref={handRef} className={s.hand}><Hand className={s.handInner} pinchRef={pinch} /></span>
                  </div>
                  <p className={s.boxCap}>fig. 2 · pillar box, KHOJJ P.O.</p>
                </div>
              </div>
            )}
          </aside>
        )}
      </div>

      <div ref={stamper} className={s.stamper} aria-hidden><Stamper /></div>
      <p className="sr-only" aria-live="polite" id="po-status">{status}</p>
    </div>
  );
}

/** The postmaster: the KHOJJ eye watching from its specimen tile. */
export function Postmaster() {
  return (
    <figure className={s.master}>
      <div className={s.masterWin}>
        <Eye className={s.masterEye} range={0.9} label="The KHOJJ eye, the postmaster, watching from the counter window" />
        <span className={s.masterBars} aria-hidden />
      </div>
      <figcaption className={s.masterPlate}>Postmaster <span lang="hi">डाकपाल</span></figcaption>
    </figure>
  );
}

export { Ring };
