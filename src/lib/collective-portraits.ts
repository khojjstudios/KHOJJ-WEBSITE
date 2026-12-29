/** Real portraits supplied for each artist, keyed by their existing handle. */
export type ArtistPortrait = {
  src: string;
  alt: string;
  position?: string;
  credit?: string;
};
export const collectivePortraits: Record<string, ArtistPortrait | undefined> =
  {};
