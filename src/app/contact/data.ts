// The KHOJJ post office: what's on the counter.
// Shared by the page (client) and POST /api/postcard (server), so ids and
// validation rules can never drift apart. Plain data only, no React.

export type Card = {
  id: string;
  no: string;
  src: string;
  /** printed caption on the picture side */
  greet: string;
  place: string;
  city: string;
  /** specimen label under the tile */
  title: string;
  /** small print on the writing side, like the blurb on a vintage postcard */
  blurb: string;
  /** object-position for the photo (portrait crops on phones) */
  focus: string;
};

export const CARDS: Card[] = [
  {
    id: "lamps",
    no: "01",
    src: "/images/dinner-lamps.jpg",
    greet: "Greetings from",
    place: "Elsewhere",
    city: "Bangalore",
    title: "The long table, lamps lit",
    blurb:
      "The long table at Elsewhere, dressed in banana leaf and lit by brass puck lamps. Gully Labs Baithak, Indiranagar.",
    focus: "62% 55%",
  },
  {
    id: "circles",
    no: "02",
    src: "/images/dinner-circles.jpg",
    greet: "Greetings from",
    place: "Elsewhere",
    city: "Bangalore",
    title: "Three moons over dinner",
    blurb:
      "Three circles hung over the room: the brush k, an Elsewhere portal and the Gully Labs mark.",
    focus: "50% 50%",
  },
  {
    id: "guests",
    no: "03",
    src: "/images/dinner-guests.jpg",
    greet: "Wish you were",
    place: "here",
    city: "Indiranagar",
    title: "Late at the table",
    blurb:
      "Second helpings by lamplight, and nobody in a hurry to leave. Elsewhere, night two.",
    focus: "34% 55%",
  },
  {
    id: "leaf",
    no: "04",
    src: "/images/prep-banana-leaf.jpg",
    greet: "Greetings from",
    place: "the kitchen",
    city: "Bangalore",
    title: "Laying the leaf",
    blurb:
      "Banana leaf going down before service. Every course is a story, and this is the first page.",
    focus: "66% 50%",
  },
  {
    id: "courtyard",
    no: "05",
    src: "/images/welcome-courtyard.jpg",
    greet: "Greetings from",
    place: "the courtyard",
    city: "Bangalore",
    title: "Clay cups, before service",
    blurb:
      "The skylit courtyard at Gully Labs, where guests were welcomed with clay cups.",
    focus: "45% 50%",
  },
  {
    id: "home",
    no: "06",
    src: "/images/arrive-come-home.jpg",
    greet: "Come",
    place: "home",
    city: "Indiranagar",
    title: "The sign on the street",
    blurb:
      "The board on the pavement outside Elsewhere. Come home, come hungry.",
    focus: "48% 50%",
  },
];

export type StampDef = {
  id: string;
  name: string;
  /** Hindi caption (printed in Devanagari) */
  hi: string;
  value: string;
  /** frame colour, lettering colour, engraving colour */
  frame: string;
  letter: string;
  art: string;
  /** picture window tint */
  window: string;
  src: string;
  /** natural aspect (w / h) of the art file */
  aspect: number;
  /** fraction of the window the art fills, and a turn in degrees */
  scale: number;
  rotate?: number;
  /** nudge in stamp units */
  dx?: number;
  dy?: number;
  caption: string;
  note: string;
};

export const STAMPS: StampDef[] = [
  {
    id: "eye",
    name: "The Postmaster",
    hi: "खोज",
    value: "₹5",
    frame: "#E0362C",
    letter: "#FBF6E9",
    art: "#6E1610",
    window: "#FBF3EA",
    src: "/brand/logo/khojj-eye-current.svg",
    aspect: 1592.8 / 2601.8,
    scale: 0.92,
    caption: "KHOJJ · THE SEARCH",
    note: "The eye that reads every postcard. Definitive issue.",
  },
  {
    id: "k",
    name: "The Brush k",
    hi: "क",
    value: "₹1",
    frame: "#0D0D0F",
    letter: "#FBF6E9",
    art: "#0D0D0F",
    window: "#F7F4EC",
    src: "/brand/logo/khojj-k-current.svg",
    aspect: 1122.7 / 2190.7,
    scale: 0.86,
    dx: 4,
    caption: "K FOR KHOJ",
    note: "One stroke of a dry brush. The first letter of search.",
  },
  {
    id: "leaf",
    name: "Banana-leaf Meal",
    hi: "भोज",
    value: "₹10",
    frame: "#3F5E2A",
    letter: "#FBF6E9",
    art: "#22380F",
    window: "#F5F4E6",
    src: "/illustrations/banana-leaf.svg",
    aspect: 2,
    scale: 1.18,
    rotate: -32,
    caption: "SADYA ON THE LEAF",
    note: "Rice first, then everything else. Eaten with the hand.",
  },
  {
    id: "lamp",
    name: "The Puck Lamp",
    hi: "दीप",
    value: "₹25",
    frame: "#5A1A12",
    letter: "#F2B632",
    art: "#7A4A08",
    window: "#FBF1DC",
    src: "/illustrations/brass-lamp.svg",
    aspect: 360 / 430,
    scale: 0.9,
    caption: "ELSEWHERE · 2026",
    note: "The brass lamps that lit the long table in Indiranagar.",
  },
  {
    id: "rice",
    name: "Pokkali Rice",
    hi: "पोक्काली",
    value: "५",
    frame: "#2E6F78",
    letter: "#FBF6E9",
    art: "#123C46",
    window: "#EFF4F0",
    src: "/illustrations/pokkali-rice.svg",
    aspect: 380 / 480,
    scale: 0.94,
    caption: "POKKALI · KERALA",
    note: "Salt-tolerant rice from the Kochi backwaters. What the land knows.",
  },
  {
    id: "auto",
    name: "The Auto",
    hi: "ऑटो",
    value: "₹2",
    frame: "#F2B632",
    letter: "#0D0D0F",
    art: "#2D4A1C",
    window: "#FBF6E2",
    src: "/illustrations/auto-rickshaw.svg",
    aspect: 520 / 360,
    scale: 1.02,
    dy: 6,
    caption: "BANGALORE · METER ON",
    note: "Green and yellow, meter (almost) on. How every chapter starts.",
  },
  {
    id: "broke",
    name: "Broke Meals",
    hi: "✱",
    value: "₹0",
    frame: "#2F5BE0",
    letter: "#FBF6E9",
    art: "#E0362C",
    window: "#F3F4FB",
    src: "/illustrations/starburst.svg",
    aspect: 1,
    scale: 1,
    caption: "TOO BROKE TO BE BORING",
    note: "Constraint is a creative tool. Priced at nothing, worth a lot.",
  },
  {
    id: "marigold",
    name: "Marigold",
    hi: "गेंदा",
    value: "₹5",
    frame: "#9AA845",
    letter: "#0D0D0F",
    art: "#B4580A",
    window: "#FCF5E4",
    src: "/illustrations/marigold.svg",
    aspect: 400 / 450,
    scale: 0.96,
    caption: "GENDA PHOOL",
    note: "On the rim of every plate at Elsewhere. For luck, and for colour.",
  },
];

export const PURPOSES = [
  { id: "seats", label: "Seats at a dinner" },
  { id: "collab", label: "Collaborate" },
  { id: "artist", label: "Artist (I make things)" },
  { id: "press", label: "Press" },
  { id: "hi", label: "Just saying hi" },
] as const;

export type PurposeId = (typeof PURPOSES)[number]["id"];

export const ADDRESS = [
  "KHOJJ,",
  "No Fixed Address,",
  "c/o The Search,",
  "India.",
];
export const PO = { name: "KHOJJ P.O.", city: "BANGALORE", pin: "560038" };
export const INSTAGRAM_DM = "https://ig.me/m/fromkhojj";

export const LIMITS = { message: 1200, name: 80, reply: 120 };

export type Postcard = {
  card: string;
  stamp: string;
  message: string;
  name: string;
  reply: string;
  purposes: PurposeId[];
};

export type Field =
  | "card"
  | "stamp"
  | "message"
  | "name"
  | "reply"
  | "purposes";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HANDLE = /^@?[A-Za-z0-9._]{1,30}$/;

export function replyKind(reply: string): "email" | "instagram" | null {
  const r = reply.trim();
  if (EMAIL.test(r)) return "email";
  if (HANDLE.test(r) && !/^\.|\.$/.test(r.replace(/^@/, "")))
    return "instagram";
  return null;
}

/** Shared validation. Returns the cleaned postcard or a map of field → message. */
export function checkPostcard(
  input: unknown,
):
  | { ok: true; value: Postcard }
  | { ok: false; errors: Partial<Record<Field, string>> } {
  const errors: Partial<Record<Field, string>> = {};
  const o = (
    typeof input === "object" && input !== null ? input : {}
  ) as Record<string, unknown>;
  const str = (k: string) => (typeof o[k] === "string" ? (o[k] as string) : "");

  const card = str("card");
  const stamp = str("stamp");
  const message = str("message").replace(/\r\n/g, "\n").trim();
  const name = str("name").trim();
  const reply = str("reply").trim();
  const rawPurposes = Array.isArray(o.purposes) ? o.purposes : [];

  if (!CARDS.some((c) => c.id === card)) errors.card = "Please try again.";
  if (!STAMPS.some((s) => s.id === stamp)) errors.stamp = "Please try again.";
  if (message.length < 2) errors.message = "Please enter a message.";
  else if (message.length > LIMITS.message)
    errors.message = `Please use fewer than ${LIMITS.message} characters.`;
  if (!name) errors.name = "Please enter your name.";
  else if (name.length > LIMITS.name)
    errors.name = "Please use a shorter name.";
  if (!reply)
    errors.reply = "Add an email or Instagram handle so we can write back.";
  else if (reply.length > LIMITS.reply || !replyKind(reply))
    errors.reply = "That doesn’t look like an email or an @handle.";

  const allowed = new Set<string>(PURPOSES.map((p) => p.id));
  const purposes = Array.from(
    new Set(
      rawPurposes.filter(
        (p): p is PurposeId => typeof p === "string" && allowed.has(p),
      ),
    ),
  );
  if (
    rawPurposes.length > PURPOSES.length ||
    purposes.length !== rawPurposes.length
  )
    errors.purposes = "Please choose a valid enquiry type.";

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value: { card, stamp, message, name, reply, purposes } };
}
