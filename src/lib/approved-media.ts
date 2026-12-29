import { pokkaliPhotos } from "./pokkali-media";

export type ApprovedPhoto = {
  src: string;
  mobileSrc?: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
  fit?: "cover" | "contain";
  credit?: string;
};

// Photographs supplied by the user. Originals remain untouched.
const tideline: ApprovedPhoto[] = [
  { src: "/images/tideline/dscf5039.webp", alt: "A long dining table set for Tideline in a warmly lit room", width: 1600, height: 2400 },
  { src: "/images/tideline/dscf5070.webp", alt: "Candlelight and place settings on the Tideline table", width: 1600, height: 2400 },
  { src: "/images/tideline/dscf5072.webp", alt: "Flowers, glassware and a candle along the dining table", width: 1600, height: 2400 },
  { src: "/images/tideline/dscf5089.webp", alt: "Piped food preparations in sculptural red serving dishes", width: 1600, height: 2400 },
  { src: "/images/tideline/dscf5170.webp", alt: "Two cooks preparing a row of dishes at the kitchen counter", width: 2400, height: 1600 },
  { src: "/images/tideline/dscf5174.webp", alt: "Two cooks working together with a saucepan during preparation", width: 1600, height: 2400 },
  { src: "/images/tideline/dscf5193.webp", alt: "Rows of dark serving bowls topped with delicate crisp garnishes", width: 1600, height: 2400 },
  { src: "/images/tideline/dscf5085.webp", alt: "Dishes being passed between two cooks during service", width: 2400, height: 1600 },
  { src: "/images/tideline/plated-fish.webp", alt: "Seared fish plated in terracotta bowls with white sauce, green oil and garnishes", width: 1800, height: 2400 },
];

export const projectPhotos: Record<string, ApprovedPhoto[] | undefined> = {
  tideline,
};

export type ApprovedFilm = {
  src: string;
  poster: string;
  title: string;
  description: string;
  width: number;
  height: number;
};

export const projectFilms: Record<string, ApprovedFilm[] | undefined> = {
  kulam: [
    { src: "/videos/itty-cora/film.mp4", poster: "/images/itty-cora/film-poster.jpg", title: "Francis Itty Cora, tasted", description: "Guests and conversation around the table at the Francis Itty Cora supper.", width: 1280, height: 720 },
  ],
  "broke-meals": [
    { src: "/videos/broke-meals/montage.mp4", poster: "/images/broke-meals/montage.jpg", title: "Broke Meals", description: "A montage documenting Broke Meals.", width: 1280, height: 720 },
  ],
};
export const projectCovers: Record<string, ApprovedPhoto | undefined> = {
  tideline: tideline[0],
  kulam: {
    src: "/images/itty-cora/table.webp",
    alt: "A table laid with banana leaves, brass lamps, glassware and red folded napkins for the Francis Itty Cora supper",
    width: 1800,
    height: 2400,
    position: "center 38%",
  },
  "broke-meals": {
    src: "/images/broke-meals/banner.webp",
    alt: "Broke Meals poster: Khojj //002. Too broke to be boring. Red lettering over a black-and-white photograph",
    width: 1080,
    height: 1350,
    fit: "contain",
  },
};
export const inquiryCovers: Record<string, ApprovedPhoto | undefined> = {
  "pokkali-rice": { ...pokkaliPhotos.farmers, src: pokkaliPhotos.farmers.mobileSrc, width: 960, height: 640 },
};

export const homepagePhotos: (ApprovedPhoto & {
  href: string;
  caption: string;
  linkLabel: string;
})[] = [{
  ...pokkaliPhotos.fields,
  position: "center 58%",
  href: "/research/pokkali-rice",
  caption: "POKKALI RICE / FROM THE FIELD",
  linkLabel: "EXPLORE THE INQUIRY",
}];
