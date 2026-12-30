import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import { Swatch } from "@/components/Swatch";
import { Photo } from "@/components/Photo";
import { Lines, Tape } from "@/components/Bits";
import { Eye } from "@/components/Eye";
import { Scatter } from "@/components/Illo";

const logoDir = path.join(process.cwd(), "public", "brand", "logo");
const has = (file: string) => existsSync(path.join(logoDir, file));

type Mark = { file: string; name: string; use: string; bg: string; dark?: boolean };
// The logo system, traced from the founder's original artwork. PNG links only show when the PNG exists.
const symbols: Mark[] = [
  { file: "khojj-eye-ink", name: "Eye · ink", use: "The finding mark. Paper, menus, stickers", bg: "var(--paper)" },
  { file: "khojj-eye-white", name: "Eye · white", use: "Dark fields and dark photos", bg: "var(--ink)", dark: true },
  { file: "khojj-eye-current", name: "Eye · currentColor", use: "Web: inherits the text colour", bg: "var(--marigold)" },
  { file: "khojj-k-ink", name: "Brush k · ink", use: "The sign-off. Paper, menus, postcards", bg: "var(--paper)" },
  { file: "khojj-k-white", name: "Brush k · white", use: "Dark fields and dark photos", bg: "var(--ink)", dark: true },
  { file: "khojj-k-current", name: "Brush k · currentColor", use: "Web: inherits the text colour", bg: "var(--cobalt)", dark: true },
  { file: "khojj-k-textured-ink", name: "Brush k · dry brush", use: "Big hero use only: keeps the speckle", bg: "var(--cream)" },
  { file: "khojj-k-textured-white", name: "Brush k · dry brush white", use: "Big hero use on dark", bg: "var(--oxblood)", dark: true },
];
const containers: Mark[] = [
  { file: "khojj-k-disc", name: "k disc · ink", use: "Primary · profile, stickers", bg: "var(--paper)" },
  { file: "khojj-k-disc-paper", name: "k disc · paper", use: "On dark", bg: "var(--ink)", dark: true },
  { file: "khojj-k-disc-cobalt", name: "k disc · cobalt", use: "Elsewhere", bg: "var(--cream)" },
  { file: "khojj-k-disc-marigold", name: "k disc · marigold", use: "Broke Meals, stickers", bg: "var(--ink)", dark: true },
  { file: "khojj-k-disc-tomato", name: "k disc · tomato", use: "Broke Meals, stickers", bg: "var(--paper)" },
  { file: "khojj-k-disc-oxblood", name: "k disc · oxblood", use: "Inquiries", bg: "var(--cream)" },
  { file: "khojj-k-disc-watercolour", name: "k disc · watercolour", use: "Archive, print", bg: "var(--paper)" },
  { file: "khojj-k-tile-ink", name: "k tile · ink", use: "Post sign-off on colour / light", bg: "var(--marigold)" },
  { file: "khojj-k-tile-paper", name: "k tile · paper", use: "Post sign-off on dark", bg: "var(--charcoal)", dark: true },
  { file: "khojj-k-tile-cobalt", name: "k tile · cobalt", use: "Sign-off, Elsewhere", bg: "var(--paper)" },
  { file: "khojj-k-tile-marigold", name: "k tile · marigold", use: "Sign-off, Broke Meals", bg: "var(--ink)", dark: true },
  { file: "khojj-k-tile-tomato", name: "k tile · tomato", use: "Sign-off, loud", bg: "var(--cream)" },
  { file: "khojj-k-tile-oxblood", name: "k tile · oxblood", use: "Sign-off, inquiries", bg: "var(--paper)" },
  { file: "khojj-eye-disc", name: "Eye disc · ink", use: "Profile, stickers", bg: "var(--paper)" },
  { file: "khojj-eye-disc-paper", name: "Eye disc · paper", use: "On dark", bg: "var(--ink)", dark: true },
  { file: "khojj-eye-disc-cobalt", name: "Eye disc · cobalt", use: "Elsewhere", bg: "var(--cream)" },
  { file: "khojj-eye-disc-marigold", name: "Eye disc · marigold", use: "Stickers", bg: "var(--ink)", dark: true },
  { file: "khojj-eye-disc-tomato", name: "Eye disc · tomato", use: "Stickers", bg: "var(--paper)" },
];
const wordmarks: Mark[] = [
  { file: "khojj-wordmark-mono-ink", name: "Wordmark · mono", use: "KHOJJ in Plex Mono, outlined", bg: "var(--paper)" },
  { file: "khojj-wordmark-mono-white", name: "Wordmark · mono white", use: "On dark", bg: "var(--ink)", dark: true },
  { file: "khojj-wordmark-serif-ink", name: "Wordmark · serif", use: "Italic khojj in Garamond, outlined", bg: "var(--cream)" },
  { file: "khojj-wordmark-serif-white", name: "Wordmark · serif white", use: "On dark", bg: "var(--cobalt)", dark: true },
];
const lockups: Mark[] = [
  { file: "khojj-lockup-signature-ink", name: "Signature lockup", use: "Eye + k + KHOJJ · hero, header", bg: "var(--paper)" },
  { file: "khojj-lockup-signature-white", name: "Signature · white", use: "On dark", bg: "var(--ink)", dark: true },
  { file: "khojj-lockup-stacked-ink", name: "Stacked lockup", use: "Eye / KHOJJ / IN SEARCH OF", bg: "var(--marigold)" },
  { file: "khojj-lockup-stacked-white", name: "Stacked · white", use: "On dark", bg: "var(--oxblood)", dark: true },
  { file: "khojj-lockup-k-ink", name: "k lockup", use: "k + KHOJJ", bg: "var(--cream)" },
  { file: "khojj-lockup-k-white", name: "k lockup · white", use: "On dark", bg: "var(--charcoal)", dark: true },
  { file: "khojj-lockup-eye-ink", name: "Eye lockup", use: "Eye + KHOJJ", bg: "var(--paper)" },
  { file: "khojj-lockup-eye-white", name: "Eye lockup · white", use: "On dark", bg: "var(--cobalt)", dark: true },
];
const sketch: Mark[] = [
  { file: "khojj-eye-sketch-ink", name: "Eye sketch · ink", use: "The original pen drawing · illustration, not a logo", bg: "var(--paper)" },
  { file: "khojj-eye-sketch-white", name: "Eye sketch · white", use: "On dark", bg: "var(--ink)", dark: true },
];

function LogoGrid({ marks, cols = 3, wide }: { marks: Mark[]; cols?: number; wide?: boolean }) {
  return (
    <div className="logo-grid" style={{ "--cols": cols } as React.CSSProperties}>
      {marks.filter((m) => has(`${m.file}.svg`)).map((m) => (
        <div key={m.file} className="logo-tile">
          <div className={`stage${wide ? " wide" : ""}`} style={{ background: m.bg }}><img src={`/brand/logo/${m.file}.svg`} alt={`KHOJJ ${m.name}`} loading="lazy" /></div>
          <div className="meta">
            <span><span className="label" style={{ display: "block" }}>{m.name}</span><span className="label-s muted">{m.use}</span></span>
            <span className="label-s" style={{ display: "flex", gap: 10 }}>
              <a href={`/brand/logo/${m.file}.svg`} download>SVG</a>
              {has(`${m.file}-512.png`) && <a href={`/brand/logo/${m.file}-512.png`} download>PNG</a>}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export const metadata: Metadata = { title: "Brand", robots: { index: false, follow: false }, description: "The KHOJJ brand guide: logo, colour, type, numbering, photography, templates and voice." };

const sections = [
  ["system", "System"], ["name", "Name"], ["logo", "Logo"], ["numbering", "Numbering"], ["type", "Type"],
  ["colour", "Colour"], ["photography", "Photography"], ["templates", "Templates"], ["voice", "Voice"], ["brief", "New chapter"], ["downloads", "Downloads"],
] as const;

const core = [
  ["Ink", "#0D0D0F", "Primary dark"], ["Charcoal", "#1C1C1C", "Texture base"], ["Paper", "#F3F0EA", "Primary light"],
  ["Cream", "#FBF6E9", "Menus, postcards"], ["White", "#FFFFFF", "Type on dark only"], ["Ash", "#8A8780", "Captions, rules"],
];
const skins: [string, string, [string, string][]][] = [
  ["KHOJJ//002 · Broke Meals", "Identity by Tanvi Shrimali", [["Marigold", "#F2B632"], ["Tomato", "#E0362C"], ["Cobalt", "#2E5BD8"], ["Oxblood", "#5A1A12"]]],
  ["Elsewhere", "With Gully Labs Baithak", [["Cobalt", "#2F5BE0"], ["Brick", "#B8322F"], ["Marigold line", "#E8B14A"], ["Cream", "#FBF6E9"]]],
  ["What the Land Knows", "Colour comes from the photographs", [["Wetland", "#3F5E2A"], ["Paddy", "#9AA845"], ["Backwater", "#2E6F78"], ["Dusk", "#2B3F66"]]],
];

const templates = [
  ["T1", "Photobook page", "Research and documentation"], ["T2", "Field-notes page", "Essays, inquiry carousels"], ["T3", "Manifesto poster", "Announcements, artist calls"],
  ["T4", "Artist card", "ARTIST//00X introductions"], ["T5", "Invitation", "Ticket drops, co-brand"], ["T6", "Archive cover", "Recaps, ARCHIVE//00X"],
];
const templateFiles = ["T1-photobook-page", "T2-field-notes", "T3-manifesto-poster", "T4-artist-card", "T5-invitation", "T6-archive-cover"];
const covers = ["01-start-here", "02-tideline", "03-broke-meals", "04-elsewhere", "05-what-the-land-knows", "06-artists", "07-archive"];

export default function Brand() {
  return (
    <>
      <section className="phead dark">
        <Scatter items={[{ name: "stamp-ring", x: "76%", y: "22%", w: "clamp(150px, 16vw, 250px)", r: 0, color: "var(--cream)", speed: 0.08 }]} />
        <div className="wrap rel">
          <div className="runhead label"><span>KHOJJ BRAND GUIDE</span><span>V0.1 · DRAFT</span></div>
          <Lines as="h1" className="big mix" lines={["fixed core.", <><em>city skin.</em></>]} style={{ color: "var(--cream)" }} />
          <p className="lede prose" style={{ marginTop: 28, opacity: 0.85 }}>Every city we go to will change the way Khojj looks and feels. This guide protects that idea. A few things never change, and everything else belongs to the chapter.</p>
        </div>
      </section>
      <Tape items={["Fixed core", "~city skin", "The eye finds", "~the k signs off", "// numbering"]} thin eye style={{ background: "var(--ink)", color: "var(--cream)" }} />

      <nav className="brand-nav label" aria-label="Brand sections">
        <div className="wrap"><div className="bn">{sections.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</div></div>
      </nav>

      {/* SYSTEM */}
      <section id="system" className="section anchor">
        <div className="wrap">
          <div className="split">
            <div>
              <p className="label">THE CORE · NEVER CHANGES</p>
              <ul>{["Name and how it’s written", "The brush k mark", "// numbering", "Voice and tone", "EB Garamond + IBM Plex Mono", "Ink · paper · white", "Credit line", "Photography principles", "Sign-off bottom-left"].map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="skin" style={{ "--skin": "#2F5BE0" } as React.CSSProperties}>
              <p className="label">THE CITY SKIN · CHANGES EVERY CHAPTER</p>
              <ul>{["Display typeface", "Chapter palette (2–4 colours)", "Illustration & pattern", "Chapter name & wordmark", "Photo grade, within the rules", "Props, textures, materials", "The designer who owns it"].map((x) => <li key={x} style={{ borderColor: "rgba(251,246,233,.3)" }}>{x}</li>)}</ul>
            </div>
          </div>
          <p className="label-s muted" style={{ marginTop: 18 }}>THE TEST: cover the chapter logo on any post. If it still reads as Khojj, the core is working.</p>
        </div>
      </section>

      {/* NAME */}
      <section id="name" className="section anchor" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="runhead label"><span>01 · NAME</span><span>KHOJ = SEARCH</span></div>
          <div className="grid-4">
            {[["KHOJJ", "Logo, headers, numbering"], ["Khojj", "Running text, captions, press"], ["@fromkhojj", "The handle only"], ["from khojj", "Sign-off phrase"]].map(([w, u]) => (
              <div key={w} style={{ borderTop: "1px solid var(--ink)", paddingTop: 16 }}>
                <p className="h2">{w}</p>
                <p className="label-s muted" style={{ marginTop: 8 }}>{u}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32 }}><span className="label">NEVER</span> <span className="muted">Khoj · KHOJ · Fromkhojj · Fromkhojj #002 · khojj in running text.</span></p>
          <p className="muted" style={{ marginTop: 10 }}>The first time the name appears in bios and press, pair it with a descriptor (“Khojj, a nomadic food &amp; culture studio”) so it isn’t confused with KHOJ, the arts organisation in Delhi.</p>
        </div>
      </section>

      {/* LOGO */}
      <section id="logo" className="section anchor dark">
        <div className="wrap">
          <div className="runhead label"><span>02 · LOGO</span><span>TWO SYMBOLS: THE EYE FINDS, THE K SIGNS OFF</span></div>
          <div className="grid-2" style={{ marginBottom: 56, alignItems: "center" }}>
            <div className="brand-duo" aria-hidden>
              <Eye style={{ height: "clamp(160px, 20vw, 280px)", color: "var(--marigold)" }} />
              <span className="k-mask" style={{ height: "clamp(160px, 20vw, 280px)", color: "var(--cream)" }} />
            </div>
            <div>
              <p className="poem">the eye is the finding. <em>the k is the hand that signs it.</em></p>
              <p style={{ marginTop: 18, opacity: 0.85 }}>Khoj means search. The hatched eye is the searching, finding part, and it can move: blink, look around, follow the cursor. The brush k is a single hand-painted gesture: one tall stem, crossed by a loop, painted with a dry brush. It only ever fades in. Keep the texture: never smooth either mark into a clean geometric shape. Clear space is the height of the k’s loop on every side. Minimum size is 24 px on screen, 8 mm in print.</p>
            </div>
          </div>
          <p className="label brand-sub">SYMBOLS</p>
          <LogoGrid marks={symbols} cols={4} />
          <p className="label brand-sub">CONTAINERS · THE K RUNS PAST THE EDGE</p>
          <LogoGrid marks={containers} cols={6} />
          <p className="label brand-sub">WORDMARKS · OUTLINED, NO FONT NEEDED</p>
          <LogoGrid marks={wordmarks} cols={4} wide />
          <p className="label brand-sub">LOCKUPS</p>
          <LogoGrid marks={lockups} cols={4} wide />
          <p className="label brand-sub">THE EYE SKETCH · ILLUSTRATION</p>
          <LogoGrid marks={sketch} cols={2} wide />
          <p className="label brand-sub">ARCHIVE</p>
          <LogoGrid marks={[{ file: "khojj-k-disc-original-archival", name: "Original", use: "Archive only: the old profile picture", bg: "#fff" }]} cols={4} />
          <div className="grid-3" style={{ marginTop: 56 }}>
            <div><p className="label">SIGN-OFF</p><p style={{ marginTop: 10, opacity: 0.85 }}>The k goes in the bottom-left corner of every post and print piece. Chapter logos go bottom-right. Never skip it.</p></div>
            <div><p className="label">CO-BRAND</p><p style={{ marginTop: 10, opacity: 0.85 }}>Our k comes first, then a thin vertical rule, then the partner. For example: [k] | Gully Labs Baithak.</p></div>
            <div><p className="label">NEVER</p><p style={{ marginTop: 10, opacity: 0.85 }}>Recolour it, outline it, rotate it, add effects, or put it on a busy photo without the disc or tile.</p></div>
          </div>
          <p className="label-s" style={{ marginTop: 28, opacity: 0.7 }}>PROFILE PICTURES: <a href="/brand/logo/khojj-instagram-profile-1080.png" download>k disc, 1080 ↓</a> · <a href="/brand/logo/khojj-instagram-profile-eye-1080.png" download>eye, 1080 ↓</a></p>
        </div>
      </section>

      {/* NUMBERING */}
      <section id="numbering" className="section anchor">
        <div className="wrap">
          <div className="runhead label"><span>03 · NUMBERING</span><span>THE // IS THE SIGNATURE</span></div>
          <div className="grid-3">
            {[["KHOJJ//00X", "Chapter", "A city or season. KHOJJ//001 Tideline, KHOJJ//002 Broke Meals."], ["NAME//00X", "Issue", "Editions inside a project. WHAT THE LAND KNOWS//002, ARCHIVE//001."], ["ARTIST//00X", "Artist", "One running count across all of Khojj. Never reset."]].map(([n, k, b]) => (
              <div key={n} style={{ borderTop: "1px solid var(--ink)", paddingTop: 18 }}>
                <p className="label" style={{ fontSize: 24 }}>{n}</p>
                <p className="h3" style={{ marginTop: 14 }}>{k}</p>
                <p className="muted" style={{ marginTop: 8 }}>{b}</p>
              </div>
            ))}
          </div>
          <p className="muted" style={{ marginTop: 32 }}>Always Plex Mono, three digits, no spaces around //. Never #, “Vol”, “Edition” or “No.” in the number itself.</p>
        </div>
      </section>

      {/* TYPE */}
      <section id="type" className="section anchor" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="runhead label"><span>04 · TYPE</span><span>TWO FACES IN THE CORE</span></div>
          <div className="specimen">
            <div><p className="label">EB GARAMOND</p><p className="label-s muted" style={{ marginTop: 6 }}>Text serif · essays, menus, captions, poems</p></div>
            <div>
              <p style={{ fontSize: "clamp(48px, 7vw, 104px)", lineHeight: 1 }}>search : trace</p>
              <p className="italic" style={{ fontSize: "clamp(32px, 4vw, 56px)", marginTop: 8 }}>what remains after something passes.</p>
              <p style={{ marginTop: 16, maxWidth: "36em" }}>Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz · 0123456789</p>
            </div>
          </div>
          <div className="specimen">
            <div><p className="label">IBM PLEX MONO</p><p className="label-s muted" style={{ marginTop: 6 }}>Numbering, headers, dates, credits</p></div>
            <div>
              <p className="label" style={{ fontSize: "clamp(32px, 5vw, 72px)", letterSpacing: ".06em" }}>KHOJJ//002</p>
              <p className="label" style={{ fontSize: 22, marginTop: 12 }}>21 &amp; 22 NOV · 7 PM · INDIRANAGAR, BANGALORE</p>
              <p className="label-s" style={{ marginTop: 16 }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789 // · ✦</p>
            </div>
          </div>
          <div className="specimen">
            <div><p className="label">INSTRUMENT SERIF</p><p className="label-s muted" style={{ marginTop: 6 }}>Website skin only · the giant display face for the wordmark, section titles and chapter names · SIL OFL · pending approval</p></div>
            <div>
              <p className="mega" style={{ fontSize: "clamp(64px, 10vw, 180px)" }}>Too broke to be <em>boring.</em></p>
              <p className="label-s" style={{ marginTop: 16 }}>Body, dates and numbers still fall back to the core pair.</p>
            </div>
          </div>
          <div style={{ marginTop: 40 }}>
            <p className="label muted" style={{ marginBottom: 8 }}>INSTAGRAM SCALE (1080 × 1350)</p>
            {[["Running header", "Plex Mono 500 · 22px · +8% · CAPS", <span key="a" className="label">WHAT THE LAND KNOWS</span>], ["Pull line", "Garamond · 56–72px · lowercase", <span key="b" style={{ fontSize: 40 }}>what lingers while everything moves.</span>], ["Body", "Garamond · 30–34px · 1.35", <span key="c">We’re using a friend’s terrace. We are starting with 8 seats.</span>], ["Caption", "Garamond italic · 20–24px", <span key="d" className="italic">pokkali archive, kochi</span>], ["Credit line", "Plex Mono · 18px · +8% · CAPS", <span key="e" className="label-s">PHOTO EID · FILM ABEL FELTON</span>]].map(([k, spec, ex]) => (
              <div key={k as string} className="scale-row"><div><p className="label">{k}</p><p className="label-s muted">{spec}</p></div><div>{ex}</div></div>
            ))}
          </div>
          <p className="muted" style={{ marginTop: 24 }}>Display faces belong to each chapter: Tideline’s lowercase geometric, Broke Meals’ hand-cut caps with the ✱ starburst O, Elsewhere’s scratch-filled caps. Use them for titles only. Body, dates and numbers always fall back to the core pair.</p>
        </div>
      </section>

      {/* COLOUR */}
      <section id="colour" className="section anchor" style={{ background: "var(--cream)" }}>
        <div className="wrap">
          <div className="runhead label"><span>05 · COLOUR</span><span>CLICK A SWATCH TO COPY</span></div>
          <p className="label" style={{ marginBottom: 16 }}>CORE NEUTRALS · ~90% OF EVERYTHING</p>
          <div className="grid-3">{core.map(([n, h, u]) => <Swatch key={h} name={n} hex={h} note={u} />)}</div>
          {skins.map(([t, s, cs]) => (
            <div key={t} style={{ marginTop: 48 }}>
              <p className="label">{t}</p>
              <p className="label-s muted" style={{ margin: "4px 0 16px" }}>{s}</p>
              <div className="grid-4">{cs.map(([n, h]) => <Swatch key={t + h} name={n} hex={h} />)}</div>
            </div>
          ))}
          <p className="label-s muted" style={{ marginTop: 32 }}>Values eyedropped from published posts. Confirm against the source files before printing.</p>
        </div>
      </section>

      {/* PHOTOGRAPHY */}
      <section id="photography" className="section anchor dark">
        <div className="wrap">
          <div className="runhead label"><span>06 · PHOTOGRAPHY</span><span>GRAIN OVER GLOSS</span></div>
          <div className="grid-3">
            <Photo src="/images/dinner-circles.jpg" alt="Night inquiry grade" caption="NIGHT · underexposed, saturated, deep blacks" ratio="45" sizes="33vw" />
            <Photo src="/images/welcome-courtyard.jpg" alt="Daylight grade" caption="DAYLIGHT · soft, natural colour, gentle grain" ratio="45" sizes="33vw" />
            <Photo src="/images/dinner-lamps.jpg" alt="Table light grade" caption="TABLE LIGHT · tungsten and candle, amber cast" ratio="45" sizes="33vw" />
          </div>
          <ol className="numbered" style={{ marginTop: 48 }}>
            {["Real people, real places. No models, no staged lifestyle.", "Hands over plates: the making, holding and serving.", "Grain over gloss. Practical light, never ring-light.", "Dignity first. Ask consent, record names, offer prints.", "Leave space. Images sit in generous negative space.", "Always credit the photographer."].map((x) => <li key={x}><span>{x}</span></li>)}
          </ol>
        </div>
      </section>

      {/* TEMPLATES */}
      <section id="templates" className="section anchor">
        <div className="wrap">
          <div className="runhead label"><span>07 · TEMPLATES</span><span>INSTAGRAM 4:5</span></div>
          <div className="templates">
            {templates.map(([id, n, u], i) => (
              <figure key={id} className="polaroid">
                <span className={`tape-strip ${["", "blue", "red"][i % 3]}`} aria-hidden />
                <a href={`/brand/templates/${templateFiles[i]}.png`} target="_blank" rel="noreferrer">
                  <img src={`/brand/templates/${templateFiles[i]}.png`} alt={`${n} template`} loading="lazy" />
                </a>
                <figcaption><span className="label" style={{ fontStyle: "normal" }}>{id} · {n}</span><br /><span className="label-s" style={{ fontStyle: "normal" }}>{u}</span></figcaption>
              </figure>
            ))}
          </div>
          <p className="label" style={{ margin: "56px 0 16px" }}>HIGHLIGHT COVERS</p>
          <div className="covers">{covers.map((c) => <img key={c} src={`/brand/covers/${c}.png`} alt={`${c.slice(3).replace(/-/g, " ")} highlight cover`} style={{ objectPosition: "50% 50%" }} />)}</div>
        </div>
      </section>

      {/* VOICE */}
      <section id="voice" className="section anchor" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="runhead label"><span>08 · VOICE</span><span>A CURIOUS COOK’S NOTEBOOK</span></div>
          <div className="grid-3">
            {[["Inquiry", "Research, teasers, openings", "what remains after something passes."], ["Scrappy", "Broke Meals, behind the scenes", "Too broke to be boring."], ["Invitation", "Artist calls, welcomes", "If you make things, there’s a seat for you."]].map(([n, u, ex]) => (
              <div key={n} style={{ borderTop: "1px solid var(--ink)", paddingTop: 18 }}>
                <p className="label">{n}</p>
                <p className="label-s muted" style={{ marginTop: 4 }}>{u}</p>
                <p className="poem italic" style={{ fontSize: 34, marginTop: 20, textTransform: "none" }}>{ex}</p>
              </div>
            ))}
          </div>
          <div className="dodont" style={{ marginTop: 48 }}>
            <div><p className="label">DO</p><ul style={{ marginTop: 12 }}>{["Ask real questions", "Name the people, places and ingredients", "Admit what we don’t know", "Credit every collaborator, every time", "Keep sentences short"].map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><p className="label">DON’T</p><ul style={{ marginTop: 12 }}>{["“exclusive”, “luxury”, “elevated”, “curated experience”", "Speak for communities. Let them speak.", "Reveal the menu or spoil surprises", "More than 2 emojis in brand captions", "Hashtags inside sentences"].map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
          <p className="label" style={{ margin: "48px 0 12px" }}>CAPTION STRUCTURE</p>
          <pre className="code">{`TITLE //00X

1–3 short paragraphs: the story or the question.

credits: @person (role) · @person (role)
details: date · venue · city · tickets

[ keyword, keyword, keyword ]`}</pre>
        </div>
      </section>

      {/* BRIEF */}
      <section id="brief" className="section anchor skin" style={{ "--skin": "#F2B632", "--skin-ink": "#0D0D0F" } as React.CSSProperties}>
        <div className="wrap">
          <div className="runhead label"><span>09 · BRIEFING A NEW CHAPTER</span><span>ONE PAGE</span></div>
          <div className="grid-2">
            <div>
              <p className="label">THE DESIGNER OWNS</p>
              <p className="h2" style={{ marginTop: 12 }}>Display type · 2–4 colour palette · illustration or pattern · chapter wordmark</p>
            </div>
            <div>
              <p className="label">THE DESIGNER KEEPS</p>
              <p className="h2" style={{ marginTop: 12 }}>k sign-off bottom-left · Plex Mono numbering · Garamond body · ink &amp; paper · credit line · photo rules</p>
            </div>
          </div>
          <p className="label" style={{ marginTop: 48 }}>DELIVERABLES</p>
          <p className="lede" style={{ marginTop: 8 }}>Chapter wordmark · templates T1–T6 in the skin · menu · postcards or zine · invitation · recap cover · source files handed back.</p>
        </div>
      </section>

      {/* DOWNLOADS */}
      <section id="downloads" className="section anchor dark">
        <div className="wrap">
          <div className="runhead label"><span>10 · DOWNLOADS</span><span>BRAND KIT</span></div>
          <div className="grid-3">
            {[["/brand/downloads/khojj-brand-kit.zip", "Full brand kit (.zip)", "Logos, fonts, colour tokens, brand guide, editable templates & covers"], ["/brand/downloads/khojj-tokens.css", "Colour + type tokens (.css)", "Drop-in CSS variables"], ["/brand/downloads/khojj-palette.json", "Palette (.json)", "Core and chapter colours"], ["/brand/logo/khojj-instagram-profile-1080.png", "Profile picture (.png)", "1080 × 1080, disc on paper"], ["/brand/logo/khojj-k-disc.svg", "Primary mark (.svg)", "Vector disc"], ["/brand/logo/khojj-eye-ink.svg", "Eye mark (.svg)", "The finding mark, ink"], ["/brand/logo/khojj-lockup-signature-ink.svg", "Signature lockup (.svg)", "Eye + k + KHOJJ, ink"], ["/brand/logo/khojj-instagram-profile-eye-1080.png", "Eye profile picture (.png)", "1080 × 1080"]].map(([href, n, u]) => (
              <a key={href} href={href} download className="dl-tile">
                <span className="h-m">{n} ↓</span>
                <span className="label-s">{u}</span>
              </a>
            ))}
          </div>
          <p className="label" style={{ margin: "56px 0 8px" }}>OPEN DECISIONS</p>
          <ul className="checklist">
            {["Retire or redraw the khoJJ wordmark (recommendation: retire)", "Approve the core type pair", "Confirm where Elsewhere and Kulam sit in the numbering", "Confirm colour values against source files", "Confirm the team and credit format", "Approve Instrument Serif as the website’s display face (site skin, not core)"].map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
