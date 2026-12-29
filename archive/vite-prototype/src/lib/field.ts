import { createContext, useContext } from "react";

export const field = {
  x: 0.52,
  y: 0.48,
  velocity: 0,
  palette: 0,
  reveal: 0,
  active: false,
  drag: false,
  trail: Array.from({ length: 8 }, () => ({ x: 0.5, y: 0.5, age: 0 })),
};
export const MotionContext = createContext({ enabled: true, toggle: () => {} });
export const useMotion = () => useContext(MotionContext);
export const worlds = [
  {
    path: "/research",
    number: "01",
    title: "Research",
    phrase: "the unnoticed",
    note: "Knowledge, materials, memory.",
  },
  {
    path: "/originals",
    number: "02",
    title: "Originals",
    phrase: "the what if",
    note: "Independent ideas, out in the world.",
  },
  {
    path: "/gatherings",
    number: "03",
    title: "Gatherings",
    phrase: "the between",
    note: "Food, conversation, being together.",
  },
  {
    path: "/production",
    number: "04",
    title: "Production",
    phrase: "the becoming",
    note: "Thought into film, space, experience.",
  },
  {
    path: "/collective",
    number: "05",
    title: "Collective",
    phrase: "the other minds",
    note: "Artists, practices, shared curiosity.",
  },
  {
    path: "/store",
    number: "06",
    title: "Store",
    phrase: "the things kept",
    note: "Objects and editions. In the making.",
  },
];
