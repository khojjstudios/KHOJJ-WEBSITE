import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  RotateCcw,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EyeArt } from "@/components/eye-art";
import { SearchHandle } from "@/components/observatory";
import { useMotion, worlds } from "@/lib/field";

gsap.registerPlugin(ScrollTrigger);

const fragments = [
  {
    title: "Regional knowledge",
    question: "Who gets to call it knowledge?",
    text: "Ways of knowing that live in places, people, and daily practice. Research begins by paying attention to what is already there.",
    type: "KNOWLEDGE SYSTEMS",
    className: "fragment-knowledge",
    mark: "↳",
  },
  {
    title: "Food cultures",
    question: "What does a meal remember?",
    text: "Food as a record of place, memory, and exchange. A way to understand culture through the things we prepare, share, and pass on.",
    type: "FOOD & MEMORY",
    className: "fragment-food",
    mark: "○",
  },
  {
    title: "Forgotten practices",
    question: "What disappears when we stop doing?",
    text: "The gestures, methods, and everyday practices that slip out of view. An invitation to notice what persists, what changes, and what might be lost.",
    type: "PRACTICE & TRANSMISSION",
    className: "fragment-practice",
    mark: "∴",
  },
  {
    title: "Materials",
    question: "What does a material know?",
    text: "Materials carry traces of their environments and the people who work with them. We approach them as a way into stories, processes, and relationships.",
    type: "MATTER & PLACE",
    className: "fragment-material",
    mark: "≈",
  },
  {
    title: "Human stories",
    question: "Whose version are we hearing?",
    text: "Culture is made and remade by people. Listening to their stories is an ongoing practice, not a way of arriving at a single, final account.",
    type: "PEOPLE & PERSPECTIVES",
    className: "fragment-human",
    mark: "“",
  },
];

export function Research() {
  const [selected, setSelected] = useState<number | null>(null);
  const [list, setList] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, y: 0, startX: 0, startY: 0, moved: false });
  const { enabled } = useMotion();
  const startDrag = (event: PointerEvent<HTMLButtonElement>) => {
    if (list) return;
    const element = event.currentTarget;
    const parent = stage.current!.getBoundingClientRect();
    drag.current = {
      x: event.clientX - parent.left - element.offsetLeft,
      y: event.clientY - parent.top - element.offsetTop,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    };
    element.style.left = `${element.offsetLeft}px`;
    element.style.top = `${element.offsetTop}px`;
    element.style.zIndex = "8";
    element.setPointerCapture(event.pointerId);
    element.dataset.dragging = "true";
  };
  const move = (event: PointerEvent<HTMLButtonElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId) || list) return;
    if (
      Math.hypot(
        event.clientX - drag.current.startX,
        event.clientY - drag.current.startY,
      ) > 5
    )
      drag.current.moved = true;
    if (!drag.current.moved) return;
    const element = event.currentTarget,
      parent = stage.current!.getBoundingClientRect();
    element.style.left = `${Math.max(0, Math.min(parent.width - element.offsetWidth, event.clientX - parent.left - drag.current.x))}px`;
    element.style.top = `${Math.max(0, Math.min(parent.height - element.offsetHeight, event.clientY - parent.top - drag.current.y))}px`;
  };
  const shuffle = () => {
    stage.current
      ?.querySelectorAll<HTMLElement>(".archive-fragment")
      .forEach((element, i) => {
        const parent = stage.current!;
        const maxX = Math.max(
          1,
          ((parent.clientWidth - element.offsetWidth - 12) /
            parent.clientWidth) *
            100,
        );
        const maxY = Math.max(
          1,
          ((parent.clientHeight - element.offsetHeight - 25) /
            parent.clientHeight) *
            100,
        );
        const x = (i * 23 + Math.random() * 14) % maxX,
          y = (i * 17 + Math.random() * 13) % maxY;
        gsap.to(element, {
          left: `${x}%`,
          top: `${y}%`,
          rotation: (Math.random() - 0.5) * 16,
          duration: enabled ? 0.8 : 0,
          delay: enabled ? i * 0.06 : 0,
          ease: "power3.inOut",
        });
      });
  };
  return (
    <main id="main" className="research-world world-page">
      <div className="world-intro research-intro">
        <span className="micro">01 / RESEARCH IS A WAY OF LOOKING.</span>
        <h1>
          A living
          <br />
          <em>question.</em>
        </h1>
        <p>
          Regional knowledge. Food cultures. Materials.
          <br />
          The familiar, waiting to become unfamiliar.
        </p>
      </div>
      <div className="archive-toolbar">
        <span className="micro">LINES OF INQUIRY / 001—005</span>
        <div>
          <Button
            variant="ghost"
            className="utility-button"
            onClick={shuffle}
            disabled={list}
          >
            Rearrange <RotateCcw size={12} />
          </Button>
          <Button
            variant="ghost"
            className="utility-button"
            onClick={() => setList((value) => !value)}
            aria-pressed={list}
          >
            {list ? "Spatial view" : "Read as list"} ↗
          </Button>
        </div>
      </div>
      <div
        ref={stage}
        className={`archive-stage ${list ? "archive-list" : ""}`}
        onPointerMove={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty(
            "--local-x",
            `${event.clientX - bounds.left}px`,
          );
          event.currentTarget.style.setProperty(
            "--local-y",
            `${event.clientY - bounds.top}px`,
          );
        }}
      >
        <span className="archive-hidden-message" aria-hidden="true">
          NOTHING
          <br />
          IS ORDINARY.
        </span>
        <span className="archive-undertext" aria-hidden="true">
          what
          <br />
          remains?
        </span>
        {fragments.map((fragment, index) => (
          <button
            key={fragment.title}
            className={`archive-fragment ${fragment.className}`}
            onPointerDown={startDrag}
            onPointerMove={move}
            onPointerUp={(event) => {
              event.currentTarget.dataset.dragging = "false";
              event.currentTarget.style.zIndex = "";
            }}
            onClick={() => {
              if (!drag.current.moved || list) setSelected(index);
              drag.current.moved = false;
            }}
          >
            <span className="fragment-index micro">
              [0{index + 1}] / {fragment.type}
            </span>
            <span className="fragment-mark" aria-hidden="true">
              {fragment.mark}
            </span>
            <h2>{fragment.title}</h2>
            <p>{fragment.question}</p>
            <span className="fragment-corner">↗</span>
          </button>
        ))}
        <span className="archive-instruction micro">
          DRAG A FRAGMENT. OPEN A QUESTION. REARRANGE WHAT YOU KNOW.
        </span>
      </div>
      <Link to="/production" className="world-crosslink micro">
        AND WHAT IF RESEARCH BECAME SOMETHING YOU COULD FEEL? ↗
      </Link>
      <SearchHandle />
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="fragment-dialog">
          {selected !== null && (
            <>
              <DialogHeader>
                <span className="micro">
                  KHOJJ RESEARCH / LINE OF INQUIRY 0{selected + 1}
                </span>
                <DialogTitle>{fragments[selected].question}</DialogTitle>
                <DialogDescription>
                  {fragments[selected].title}
                </DialogDescription>
              </DialogHeader>
              <p className="fragment-reading">{fragments[selected].text}</p>
              <span className="micro">
                A SEARCH IN PROGRESS. NOT A FINAL ANSWER.
              </span>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}

const originals = [
  {
    name: "Broke Meals",
    words: ["BROKE", "MEALS"],
    className: "broke",
    number: "I",
  },
  {
    name: "Tideline",
    words: ["Tide", "line."],
    className: "tideline",
    number: "II",
  },
  {
    name: "What the Land Knows",
    words: ["WHAT THE", "LAND", "KNOWS"],
    className: "land",
    number: "III",
  },
];

export function Originals() {
  const root = useRef<HTMLElement>(null),
    track = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [posterIndex, setPosterIndex] = useState(0);
  const { enabled } = useMotion();
  useEffect(() => {
    const media = gsap.matchMedia();
    if (enabled)
      media.add(
        "(min-width: 801px)",
        () => {
          gsap.to(track.current, {
            x: () => -(track.current!.scrollWidth - innerWidth + 80),
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.9,
              invalidateOnRefresh: true,
              onUpdate: (self) => setPosterIndex(Math.round(self.progress * 2)),
            },
          });
          gsap.utils
            .toArray<HTMLElement>(".moving-poster")
            .forEach((poster, i) => {
              gsap.fromTo(
                poster,
                { rotateY: i % 2 ? -12 : 12 },
                {
                  rotateY: i % 2 ? 9 : -9,
                  ease: "none",
                  scrollTrigger: {
                    trigger: root.current,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1,
                  },
                },
              );
            });
        },
        root,
      );
    return () => media.revert();
  }, [enabled]);
  const movePoster = (direction: number) => {
    const next = Math.max(
      0,
      Math.min(originals.length - 1, posterIndex + direction),
    );
    setPosterIndex(next);
    if (enabled && innerWidth > 800 && root.current) {
      window.scrollTo({
        top:
          root.current.offsetTop +
          ((root.current.offsetHeight - innerHeight) * next) / 2,
        behavior: "smooth",
      });
    } else {
      track.current?.children[next]?.scrollIntoView({
        block: "nearest",
        inline: "center",
        behavior: enabled ? "smooth" : "instant",
      });
    }
  };
  return (
    <main
      ref={root}
      id="main"
      className={`originals-world ${!enabled ? "originals-still" : ""}`}
    >
      <div className="poster-stage">
        <div className="poster-heading">
          <span className="micro">02 / ORIGINAL IDEAS. THEIR OWN WORLDS.</span>
          <h1 aria-label="What if.">
            What
            <br />
            <em>if.</em>
          </h1>
          <p>
            Our own cultural IPs.
            <br />
            No single medium. No borrowed point of view.
          </p>
          <span className="poster-scroll-hint micro">
            SCROLL TO MOVE THROUGH THE COLLECTION <ArrowRight size={16} />
          </span>
          <nav className="poster-navigation" aria-label="Browse original IPs">
            <Button
              variant="ghost"
              className="utility-button"
              aria-label="Previous poster"
              disabled={posterIndex === 0}
              onClick={() => movePoster(-1)}
            >
              <ArrowLeft size={16} />
            </Button>
            <span className="micro" aria-live="polite">
              0{posterIndex + 1} / 03
            </span>
            <Button
              variant="ghost"
              className="utility-button"
              aria-label="Next poster"
              disabled={posterIndex === 2}
              onClick={() => movePoster(1)}
            >
              <ArrowRight size={16} />
            </Button>
          </nav>
        </div>
        <div
          ref={track}
          className="posters-track"
          onScroll={(event) => {
            if (innerWidth <= 800) {
              const first = event.currentTarget
                .firstElementChild as HTMLElement | null;
              if (first)
                setPosterIndex(
                  Math.max(
                    0,
                    Math.min(
                      2,
                      Math.round(
                        event.currentTarget.scrollLeft /
                          (first.offsetWidth + 20),
                      ),
                    ),
                  ),
                );
            }
          }}
        >
          {originals.map((original, index) => (
            <button
              key={original.name}
              className={`moving-poster poster-${original.className}`}
              onClick={() => setSelected(index)}
              aria-label={`Open ${original.name}`}
            >
              <span className="poster-edition micro">
                KHOJJ ORIGINALS / {original.number}
              </span>
              <span className="moving-poster-type">
                {original.words.map((word) => (
                  <span key={word}>{word}</span>
                ))}
              </span>
              {index === 0 ? (
                <div className="broke-stamp" aria-hidden="true">
                  A<br />
                  KHOJJ
                  <br />
                  ORIGINAL
                </div>
              ) : index === 1 ? (
                <svg
                  viewBox="0 0 500 500"
                  className="tideline-waves"
                  aria-hidden="true"
                >
                  {Array.from({ length: 15 }, (_, i) => (
                    <ellipse
                      key={i}
                      cx="250"
                      cy="250"
                      rx={30 + i * 17}
                      ry={15 + i * 10}
                    />
                  ))}
                </svg>
              ) : (
                <span className="land-roots" aria-hidden="true">
                  ↟ ↟ ↟
                </span>
              )}
              <span className="moving-poster-bottom micro">
                INDEPENDENT CULTURAL IP<span>LOOK CLOSER ↗</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="fragment-dialog original-dialog">
          {selected !== null && (
            <>
              <DialogHeader>
                <span className="micro">
                  KHOJJ ORIGINALS / {originals[selected].number}
                </span>
                <DialogTitle>{originals[selected].name}</DialogTitle>
                <DialogDescription>
                  An independent Khojj cultural IP.
                </DialogDescription>
              </DialogHeader>
              <p className="fragment-reading">
                A world of its own, within the wider practice. Project notes and
                documentation will be shared here.
              </p>
              <Link className="utility-button" to="/studio">
                THE PRACTICE BEHIND THE IDEA ↗
              </Link>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}

const tablePrompts = [
  {
    label: "a shared meal",
    thought: "What do we carry to the table?",
    detail: "Food as a starting point. People as the reason.",
  },
  {
    label: "a little time",
    thought: "What happens when we stay a little longer?",
    detail: "Making space for a conversation to find its own shape.",
  },
  {
    label: "another perspective",
    thought: "When did a stranger change your mind?",
    detail: "Different people. A shared moment. Something new between them.",
  },
  {
    label: "an open question",
    thought: "What have you been meaning to ask?",
    detail: "The most interesting part is sometimes the question itself.",
  },
  {
    label: "an empty chair",
    thought: "Who else should be in the room?",
    detail: "A gathering becomes what its people bring to it.",
  },
  {
    label: "the unexpected",
    thought: "What if we left something unplanned?",
    detail: "A little room for what couldn’t have been arranged.",
  },
];

export function Gatherings() {
  const [seat, setSeat] = useState<number | null>(null);
  return (
    <main id="main" className="gatherings-world world-page">
      <div className="gathering-heading">
        <span className="micro">03 / CULTURE HAPPENS BETWEEN PEOPLE.</span>
        <h1>
          Come a<br />
          <em>little closer.</em>
        </h1>
        <p>
          Food. Conversation. Curiosity.
          <br />
          An intentional space, not just a place.
        </p>
      </div>
      <div className="shared-table">
        <span className="table-caption micro">
          THERE’S ROOM FOR ANOTHER THOUGHT.
        </span>
        <svg
          className="table-drawing"
          viewBox="0 0 1000 650"
          aria-hidden="true"
        >
          <ellipse cx="500" cy="325" rx="350" ry="220" />
          <ellipse cx="500" cy="325" rx="341" ry="211" />
          {[
            [500, 110],
            [805, 215],
            [805, 435],
            [500, 540],
            [195, 435],
            [195, 215],
          ].map(([x, y], i) => (
            <g key={i} className={seat === i ? "plate-selected" : ""}>
              <circle cx={x} cy={y} r="38" />
              <circle cx={x} cy={y} r="30" />
            </g>
          ))}
        </svg>
        <div className="table-thought" aria-live="polite">
          <span className="micro">
            {seat === null
              ? "PULL UP A THOUGHT."
              : `AT THE TABLE / 0${seat + 1}`}
          </span>
          <p key={seat}>
            {seat === null
              ? "What do we bring\nto the table?"
              : tablePrompts[seat].thought}
          </p>
          <small>
            {seat === null
              ? "Touch a place. Begin somewhere."
              : tablePrompts[seat].detail}
          </small>
        </div>
        {tablePrompts.map((prompt, index) => (
          <button
            key={prompt.label}
            className={`table-seat seat-${index} ${seat === index ? "is-selected" : ""}`}
            onClick={() => setSeat(index)}
            aria-pressed={seat === index}
          >
            <span>0{index + 1}</span>
            {prompt.label}
            <i>+</i>
          </button>
        ))}
      </div>
      <div className="gathering-afterword">
        <p>
          Not an audience.
          <br />
          <em>A part of it.</em>
        </p>
        <div>
          <span className="micro">KHOJJ AS A GATHERING</span>
          <p>
            We create intentional spaces for people to come together through
            food, conversation, and curiosity. What happens between people is
            the work.
          </p>
          <Link to="/collective" className="utility-button">
            AND WHO DO WE MAKE WITH? ↗
          </Link>
        </div>
      </div>
    </main>
  );
}

const chapters = [
  {
    word: "observe.",
    note: "A point of view begins with paying attention.",
    medium: "RESEARCH → POSSIBILITY",
    shape: "observe",
  },
  {
    word: "translate.",
    note: "Let the idea find the medium it needs.",
    medium: "FILM · INSTALLATION · SPATIAL EXPERIENCE",
    shape: "translate",
  },
  {
    word: "make felt.",
    note: "Not only something to see. Something to experience.",
    medium: "PRODUCTION → CULTURAL ENCOUNTER",
    shape: "felt",
  },
];

export function Production() {
  const root = useRef<HTMLElement>(null);
  const [chapter, setChapter] = useState(0);
  const { enabled } = useMotion();
  useEffect(() => {
    if (!enabled) return;
    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) =>
          setChapter(Math.min(2, Math.floor(self.progress * 3))),
      });
      gsap.to(".cinema-sculpture", {
        rotate: 95,
        scale: 1.6,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      });
    }, root);
    return () => context.revert();
  }, [enabled]);
  const go = (index: number) => {
    setChapter(index);
    if (enabled && root.current)
      window.scrollTo({
        top:
          root.current.offsetTop +
          (root.current.offsetHeight - innerHeight) * (index / 3 + 0.03),
        behavior: "smooth",
      });
  };
  return (
    <main
      ref={root}
      id="main"
      className={`production-world ${enabled ? "" : "production-still"}`}
    >
      <div className="cinema-stage">
        <div className="cinema-top micro">
          <span>04 / CULTURAL PRODUCTION</span>
          <span>AN IDEA DOESN’T HAVE TO STAY AN IDEA.</span>
        </div>
        <div
          className={`cinema-sculpture sculpture-${chapters[chapter].shape}`}
          aria-hidden="true"
        >
          {Array.from({ length: 18 }, (_, i) => (
            <span key={i} style={{ "--slice": i } as CSSProperties} />
          ))}
        </div>
        <div className="cinema-copy">
          <span className="micro">FRAME 0{chapter + 1} / 03</span>
          <h1 key={chapter}>{chapters[chapter].word}</h1>
          <p>{chapters[chapter].note}</p>
        </div>
        <div className="cinema-bottom">
          <span className="micro">{chapters[chapter].medium}</span>
          <nav aria-label="Production chapters">
            {chapters.map((item, index) => (
              <Button
                key={item.word}
                variant="ghost"
                className={chapter === index ? "is-selected" : ""}
                aria-pressed={chapter === index}
                onClick={() => go(index)}
              >
                0{index + 1}
                <span>{item.word}</span>
              </Button>
            ))}
          </nav>
          <span className="micro cinema-scroll">
            SCROLL TO TRANSLATE <ArrowDown size={13} />
          </span>
        </div>
        <p className="cinema-footnote micro">
          AN ABSTRACT FORM STUDY. FILMS, INSTALLATIONS, SPACES & CREATIVE
          COLLABORATIONS.
        </p>
      </div>
    </main>
  );
}

const disciplines = [
  {
    name: "Image",
    copy: "A way of seeing. A way of changing what is seen.",
    x: 24,
    y: 26,
  },
  {
    name: "Food",
    copy: "Material, memory, and a reason to gather.",
    x: 68,
    y: 21,
  },
  {
    name: "Film",
    copy: "A point of view, unfolding through time.",
    x: 85,
    y: 48,
  },
  {
    name: "Space",
    copy: "An idea that you can find yourself inside.",
    x: 65,
    y: 76,
  },
  {
    name: "Material",
    copy: "The things we make with. The stories they carry.",
    x: 34,
    y: 79,
  },
  {
    name: "Words",
    copy: "The question that starts a conversation.",
    x: 12,
    y: 54,
  },
];

export function Collective() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <main id="main" className="collective-world world-page">
      <div className="constellation-title">
        <span className="micro">05 / MANY MINDS. NO SINGLE CENTRE.</span>
        <h1>
          Never
          <br />
          <em>alone.</em>
        </h1>
        <p>
          An artist collective. A circle of collaborators.
          <br />A practice made richer by other perspectives.
        </p>
      </div>
      <div className="constellation">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {disciplines.map((point, i) => (
            <g key={point.name} className={active === i ? "line-active" : ""}>
              <path
                d={`M50 49 Q${point.x + 8} ${point.y - 6} ${point.x} ${point.y}`}
              />
              <path
                d={`M${point.x} ${point.y} L${disciplines[(i + 1) % disciplines.length].x} ${disciplines[(i + 1) % disciplines.length].y}`}
              />
            </g>
          ))}
        </svg>
        <div className="constellation-centre">
          <span className="constellation-eye">
            <EyeArt />
          </span>
          <span className="micro">KHOJJ</span>
        </div>
        {disciplines.map((point, index) => (
          <button
            key={point.name}
            style={{ left: `${point.x}%`, top: `${point.y}%` }}
            className={`constellation-node ${active === index ? "is-selected" : ""}`}
            onClick={() => setActive(index)}
            aria-pressed={active === index}
          >
            <i />
            <span>{point.name}</span>
            <small>0{index + 1}</small>
          </button>
        ))}
      </div>
      <div className="constellation-reading" aria-live="polite">
        <span className="micro">
          {active === null
            ? "A MAP OF DISCIPLINES, NOT A LIMIT."
            : `CONNECTION 0${active + 1}`}
        </span>
        <p>
          {active === null
            ? "Different mediums.\nA shared curiosity."
            : disciplines[active].copy}
        </p>
        <Link to="/production" className="micro">
          WHAT COULD WE MAKE TOGETHER? ↗
        </Link>
      </div>
    </main>
  );
}

export function Store() {
  const [turn, setTurn] = useState(0);
  return (
    <main id="main" className="store-world world-page">
      <div className="store-label">
        <span className="micro">06 / THE FUTURE STORE</span>
        <p>
          Something to
          <br />
          <em>hold on to.</em>
        </p>
      </div>
      <h1 className="sr-only">
        The Khojj store. Objects, materials, and editions. In the making.
      </h1>
      <button
        className="object-stage"
        onClick={() => setTurn((value) => value + 1)}
        aria-label="Turn the object to explore objects, materials, and editions"
      >
        <span
          className="type-object"
          style={{ "--turn": `${turn * 120 - 24}deg` } as CSSProperties}
        >
          {["objects.", "materials.", "editions."].map((word, index) => (
            <span key={word} className={`object-face face-${index}`}>
              <small className="micro">KHOJJ / STILL BECOMING</small>
              <strong>{word}</strong>
              <span className="object-mark" aria-hidden="true">
                ✳
              </span>
            </span>
          ))}
        </span>
        <span className="object-shadow" />
        <span className="object-instruction micro">
          TOUCH TO TURN IT. <RotateCcw size={13} />
        </span>
      </button>
      <div className="store-colophon">
        <span className="micro">NOT FOR SALE. NOT YET.</span>
        <p>
          A future space for objects, materials, and editions
          <br />
          emerging from our cultural practice.
        </p>
        <Link to="/originals" className="utility-button">
          WHILE THIS TAKES SHAPE, FOLLOW AN IDEA ↗
        </Link>
      </div>
    </main>
  );
}

export function Studio() {
  const root = useRef<HTMLElement>(null);
  const { enabled } = useMotion();
  useEffect(() => {
    if (!enabled) return;
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".manifesto-line").forEach((line) =>
        gsap.fromTo(
          line,
          { opacity: 0.22 },
          {
            opacity: 1,
            scrollTrigger: {
              trigger: line,
              start: "top 88%",
              end: "top 48%",
              scrub: 0.6,
            },
          },
        ),
      );
    }, root);
    return () => context.revert();
  }, [enabled]);
  return (
    <main ref={root} id="main" className="studio-world world-page">
      <div className="studio-origin micro">
        INDEPENDENT.
        <br />
        NOMADIC.
        <br />
        BORN OUT OF INDIA.
      </div>
      <div className="studio-manifesto">
        <span className="micro">07 / AN ACT OF SEARCHING</span>
        <h1>
          Khojj is
          <br />a <em>search.</em>
          <br />
          <span className="manifesto-asterisk" aria-hidden="true">
            *
          </span>{" "}
          Not a<br />
          fixed thing.
        </h1>
        <p className="manifesto-line">
          A cultural studio interested in understanding culture, questioning the
          familiar, and translating what we discover.
        </p>
        <p className="manifesto-line">
          Into experiences. Objects. Films. Installations. Gatherings.{" "}
          <em>Original ideas.</em>
        </p>
        <p className="manifesto-line">
          We <Link to="/research">research</Link>. We{" "}
          <Link to="/gatherings">gather</Link>. We{" "}
          <Link to="/originals">build our own worlds</Link>. We{" "}
          <Link to="/production">make things felt</Link>.
        </p>
        <p className="manifesto-line">
          And we do it with <Link to="/collective">other minds</Link>.
        </p>
        <div className="studio-end">
          <span className="micro">BETWEEN DISCIPLINES. ALWAYS IN SEARCH.</span>
          <Link to="/home">
            Where to next?
            <ArrowUpRight strokeWidth={1} />
          </Link>
        </div>
      </div>
    </main>
  );
}

export function PracticeIndex() {
  return (
    <main id="main" className="practice-world world-page">
      <span className="micro">A CONNECTED PRACTICE / MANY WAYS IN</span>
      <h1>
        We don’t stay
        <br />
        <em>in one place.</em>
      </h1>
      <div className="practice-sentence">
        {worlds.map((world, index) => (
          <Link key={world.path} to={world.path}>
            <sup>0{index + 1}</sup>
            {world.title}
            <span>{world.note}</span>
            <ArrowUpRight strokeWidth={1} />
          </Link>
        ))}
      </div>
    </main>
  );
}

export function NotFound() {
  return (
    <main id="main" className="lost-world world-page">
      <span className="micro">404 / YOU FOUND THE UNFOUND.</span>
      <h1>
        Nothing
        <br />
        <em>here. Yet.</em>
      </h1>
      <Link to="/home" className="utility-button">
        <ArrowLeft size={16} /> KEEP SEARCHING
      </Link>
    </main>
  );
}
