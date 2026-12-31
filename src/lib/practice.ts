export type PracticeId = "research" | "originals" | "gatherings" | "collective";
export type PracticeImage = {
  src: string;
  alt: string;
  position?: string;
  credit?: string;
};
export type PracticeArea = {
  id: PracticeId;
  number: string;
  name: string;
  definition: string;
  description: string;
  detail: string;
  href: string;
  link: string;
  illustration: string;
  image: PracticeImage | null;
};

/** Replace each null image with an approved Khojj photograph when supplied. */
export const practiceAreas: PracticeArea[] = [
  {
    id: "research",
    number: "01",
    name: "Labs",
    definition: "Culture, communities, and knowledge.",
    description:
      "We study cultural practices, local knowledge, and the people who carry them. The research becomes films, publications, archives, and new questions.",
    detail: "KNOWLEDGE / PEOPLE / PLACE",
    href: "/labs",
    link: "EXPLORE THE LABS",
    illustration: "pokkali-rice",
    image: null,
  },
  {
    id: "originals",
    number: "02",
    name: "Originals",
    definition: "Independent projects created by Khojj.",
    description:
      "We develop our own cultural projects and ideas, from Tideline to Broke Meals. Each project takes the form that best expresses the idea.",
    detail: "TIDELINE / BROKE MEALS / ORIGINAL IDEAS",
    href: "/chapters",
    link: "EXPLORE OUR PROJECTS",
    illustration: "chef-knife",
    image: null,
  },
  {
    id: "gatherings",
    number: "03",
    name: "Gatherings",
    definition: "Brand dinners and cultural gatherings.",
    description:
      "We create brand dinners and cultural gatherings through food, art, and conversation. Research, curation, and production come together in experiences shaped around a shared idea.",
    detail: "BRAND DINNERS / CULTURAL GATHERINGS",
    href: "/gatherings",
    link: "EXPLORE THE GATHERINGS",
    illustration: "table-setting",
    image: null,
  },
  {
    id: "collective",
    number: "04",
    name: "Awara",
    definition: "Shared experiences. Shared making.",
    description:
      "Awara brings people together around cultural experiences and shared projects. Come along to a gathering, explore a project call, and meet the people who have worked with Khojj.",
    detail: "COMMUNITY / PROJECT CALLS / COLLABORATIONS",
    href: "/awara",
    link: "MEET AWARA",
    illustration: "asterisk",
    image: null,
  },
];
