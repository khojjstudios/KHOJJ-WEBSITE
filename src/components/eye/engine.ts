// The KHOJJ eye engine. One shared animation loop drives every eye on the page.
//
// How the eye behaves (in order of priority):
//  1. Follows a fine pointer (mouse / pen) with a spring, a little overshoot, and
//     a pupil that sits slightly ahead of the iris for depth.
//  2. When nobody is pointing, it SEARCHES: real eyes don't drift in sine waves,
//     they make quick jumps (saccades) between fixations, then hold, with tiny tremor.
//  3. It blinks on its own (random 2.8 to 6.5 s, sometimes a double blink), on click,
//     and when the pointer comes back into the window.
//  4. The pupil dilates when the pointer finds something clickable, and narrows
//     when you come right up close. Hover the eye itself and it squints at you.
//  5. While you scroll, it glances in the scroll direction.
// Everything stops under prefers-reduced-motion and when the eye is off screen.

export type EyeParts = {
  root: HTMLElement;
  ball: SVGGElement; // iris + pupil, translated
  pupil: SVGGElement; // pupil only: extra parallax + dilation
  lid: SVGGElement; // whole eye: blink + squint (scaleX about the almond centre)
  follow: boolean;
  range: number;
};

type Spring = { x: number; v: number };
const spring = (s: Spring, target: number, k: number, damp: number, dt: number) => {
  // semi-implicit Euler, stable for our dt clamp
  const a = k * (target - s.x) - damp * s.v;
  s.v += a * dt;
  s.x += s.v * dt;
};

// gaze limits in the eye's own units (the opening is ~690 wide × 1830 tall)
const RX = 165;
const RY = 290;
const NEUTRAL_X = -150; // drawn pupil sits right; neutral centres it in the almond
const PUPIL_C: readonly [number, number] = [1021, 1261];
const LID_C: readonly [number, number] = [805, 1368];

type Inst = EyeParts & {
  gx: Spring; gy: Spring; dil: Spring; sq: Spring;
  visible: boolean;
  fixX: number; fixY: number; nextFix: number; fast: boolean;
  nextBlink: number; blinking: number; // ms timestamp blink started, 0 = not
  doubleBlink: boolean;
  hoverSelf: boolean;
  cx: number; cy: number; rectAt: number;
  io: IntersectionObserver;
  onEnter: () => void; onLeave: () => void;
};

const insts = new Set<Inst>();
let raf = 0;
let last = 0;
const ptr = { x: -1, y: -1, at: -1e9, overLink: false, inside: true };
let scrollV = 0; let lastScrollY = 0; let lastScrollAt = 0;
let listening = false;

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const now = () => performance.now();

function scheduleBlink(i: Inst, t: number) { i.nextBlink = t + rnd(2800, 6500); i.doubleBlink = Math.random() < 0.15; }
function blink(i: Inst, delay = 0) { const t = now() + delay; if (!i.blinking || t - i.blinking > 260) i.blinking = t; }

function pickFixation(i: Inst, t: number) {
  // biased toward the middle, occasionally a long look to one side
  const wide = Math.random() < 0.25;
  const r = Math.sqrt(Math.random()) * (wide ? 1 : 0.6);
  const a = Math.random() * Math.PI * 2;
  i.fixX = Math.cos(a) * r * RX * i.range;
  i.fixY = Math.sin(a) * r * RY * i.range;
  i.fast = true; // saccade
  i.nextFix = t + rnd(600, 2300);
  if (Math.random() < 0.18) blink(i, 40); // eyes often blink during big shifts
}

// blink curve: fast close, brief hold, slower open (ms → openness 1..0)
function lidOpen(dt: number) {
  if (dt < 0) return 1;
  if (dt < 70) return 1 - easeIn(dt / 70);
  if (dt < 110) return 0;
  if (dt < 260) return easeOut((dt - 110) / 150);
  return 1;
}
const easeIn = (x: number) => x * x * x;
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

function frame(t: number) {
  raf = 0;
  const dt = Math.min(0.05, Math.max(0.001, (t - (last || t)) / 1000));
  last = t;
  let any = false;
  const pointerLive = ptr.x >= 0 && t - ptr.at < 3000 && ptr.inside;
  if (t - lastScrollAt > 120) scrollV *= 0.85;

  for (const i of insts) {
    if (!i.visible) continue;
    any = true;
    // ── target gaze
    let tx: number, ty: number, k = 210, c = 25;
    if (i.follow && pointerLive) {
      if (t - i.rectAt > 250) { const r = i.root.getBoundingClientRect(); i.cx = r.left + r.width * 0.5; i.cy = r.top + r.height * 0.5; i.rectAt = t; }
      const dx = ptr.x - i.cx, dy = ptr.y - i.cy;
      const len = Math.hypot(dx, dy) || 1;
      const m = Math.tanh(len / 360); // gentle near the eye, saturates far away
      tx = (dx / len) * m * RX * i.range;
      ty = (dy / len) * m * RY * i.range;
      // micro-tremor so a still eye is never dead
      tx += Math.sin(t / 97) * 2.2; ty += Math.cos(t / 131) * 2.2;
    } else {
      if (t > i.nextFix) pickFixation(i, t);
      tx = i.fixX + Math.sin(t / 83) * 3; ty = i.fixY + Math.cos(t / 109) * 3;
      if (i.fast) { k = 520; c = 34; if (Math.abs(i.gx.x - tx) < 6 && Math.abs(i.gy.x - ty) < 10) i.fast = false; }
    }
    // glance with the scroll
    ty += Math.max(-1, Math.min(1, scrollV / 2500)) * RY * 0.55 * i.range;
    // keep inside an ellipse
    const e = Math.hypot(tx / (RX * i.range), ty / (RY * i.range));
    if (e > 1) { tx /= e; ty /= e; }
    spring(i.gx, tx, k, c, dt);
    spring(i.gy, ty, k, c, dt);

    // ── pupil: dilate on links, narrow up close, squint when hovered
    let dTarget = 1 + Math.sin(t / 1900) * 0.03; // breathing
    if (pointerLive && i.follow) {
      if (ptr.overLink) dTarget = 1.24;
      const close = Math.hypot(ptr.x - i.cx, ptr.y - i.cy);
      if (close < 110) dTarget = 0.8;
    }
    if (i.hoverSelf) dTarget = 0.72;
    spring(i.dil, dTarget, 180, 22, dt);
    spring(i.sq, i.hoverSelf ? 0.7 : 1, 160, 20, dt);

    // ── blink
    if (t > i.nextBlink && !i.blinking) { blink(i); }
    let open = 1;
    if (i.blinking) {
      const bt = t - i.blinking;
      open = lidOpen(bt);
      if (bt > 260) {
        if (i.doubleBlink) { i.doubleBlink = false; i.blinking = t + 90; }
        else { i.blinking = 0; scheduleBlink(i, t); }
      }
    }

    // ── write transforms (SVG attributes: cheap, no layout)
    const bx = NEUTRAL_X + i.gx.x, by = i.gy.x;
    i.ball.setAttribute("transform", `translate(${bx.toFixed(1)} ${by.toFixed(1)})`);
    const px = i.gx.x * 0.16, py = i.gy.x * 0.1, s = i.dil.x;
    i.pupil.setAttribute("transform", `translate(${(PUPIL_C[0] + px).toFixed(1)} ${(PUPIL_C[1] + py).toFixed(1)}) scale(${s.toFixed(3)}) translate(${-PUPIL_C[0]} ${-PUPIL_C[1]})`);
    const sx = Math.max(0.04, open * i.sq.x);
    const sy = 1 + (1 - open) * 0.035;
    i.lid.setAttribute("transform", `translate(${LID_C[0]} ${LID_C[1]}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(${-LID_C[0]} ${-LID_C[1]})`);
  }
  if (any) raf = requestAnimationFrame(frame);
}

function kick() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }

function listen() {
  if (listening) return;
  listening = true;
  const isLink = (el: EventTarget | null) => !!(el as Element | null)?.closest?.("a, button, input, textarea, select, [role=button], [data-cursor]");
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    ptr.x = e.clientX; ptr.y = e.clientY; ptr.at = now(); ptr.inside = true; kick();
  }, { passive: true });
  window.addEventListener("pointerover", (e) => { ptr.overLink = isLink(e.target); }, { passive: true });
  window.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch") { ptr.x = e.clientX; ptr.y = e.clientY; ptr.at = now(); }
    for (const i of insts) blink(i, Math.random() * 60);
    kick();
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { ptr.inside = false; });
  document.documentElement.addEventListener("pointerenter", () => { ptr.inside = true; for (const i of insts) blink(i, Math.random() * 80); kick(); });
  window.addEventListener("scroll", () => {
    const y = window.scrollY, t = now();
    const dt = Math.max(16, t - lastScrollAt);
    scrollV = scrollV * 0.6 + ((y - lastScrollY) / dt) * 1000 * 0.4;
    lastScrollY = y; lastScrollAt = t;
    for (const i of insts) i.rectAt = 0;
    kick();
  }, { passive: true });
  window.addEventListener("resize", () => { for (const i of insts) i.rectAt = 0; }, { passive: true });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
}

export function mountEye(parts: EyeParts): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // neutral pose either way
  parts.ball.setAttribute("transform", `translate(${NEUTRAL_X} 0)`);
  if (reduce) return () => {};
  listen();
  const t = now();
  const inst: Inst = {
    ...parts,
    gx: { x: 0, v: 0 }, gy: { x: 0, v: 0 }, dil: { x: 1, v: 0 }, sq: { x: 1, v: 0 },
    visible: false, fixX: 0, fixY: 0, nextFix: t + rnd(300, 900), fast: false,
    nextBlink: 0, blinking: 0, doubleBlink: false, hoverSelf: false,
    cx: 0, cy: 0, rectAt: 0,
    io: new IntersectionObserver(([en]) => { inst.visible = en.isIntersecting; if (inst.visible) kick(); }, { rootMargin: "80px" }),
    onEnter: () => { inst.hoverSelf = true; kick(); },
    onLeave: () => { inst.hoverSelf = false; },
  };
  scheduleBlink(inst, t - 1500);
  inst.io.observe(parts.root);
  parts.root.addEventListener("pointerenter", inst.onEnter);
  parts.root.addEventListener("pointerleave", inst.onLeave);
  insts.add(inst);
  kick();
  return () => {
    insts.delete(inst);
    inst.io.disconnect();
    parts.root.removeEventListener("pointerenter", inst.onEnter);
    parts.root.removeEventListener("pointerleave", inst.onLeave);
  };
}

/** Make every eye on the page blink now (e.g. on route change or a "found it" moment). */
export function blinkAll() { for (const i of insts) blink(i, Math.random() * 50); kick(); }
