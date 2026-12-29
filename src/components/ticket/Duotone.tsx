import Image from "next/image";
import type { CSSProperties } from "react";
import s from "./duotone.module.css";

// A photo printed in two inks: the shadows in `dark`, the highlights in
// `light`. Pure CSS (grayscale + screen + multiply), so it works anywhere,
// including pages kept hidden by <Activity>.
type Props = {
  src: string;
  alt: string;
  dark: string;
  light: string;
  position?: string;
  sizes?: string;
  priority?: boolean;
  /** extra contrast for flat photos (default 1.12) */
  contrast?: number;
  className?: string;
  style?: CSSProperties;
};

export function Duotone({ src, alt, dark, light, position, sizes = "100vw", priority, contrast = 1.12, className = "", style }: Props) {
  return (
    <div className={`${s.duo} ${className}`} style={{ "--duo-dark": dark, "--duo-light": light, "--duo-c": contrast, ...style } as CSSProperties}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover", objectPosition: position }} />
    </div>
  );
}
