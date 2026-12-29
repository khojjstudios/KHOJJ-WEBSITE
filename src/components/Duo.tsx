import Image from "next/image";

// A duotone photo: the picture in two plate colours (shadows `lo`, highlights `hi`).
// Grayscale + multiply over the highlight colour, then the shadow colour with
// `lighten` on top. `colour` lets the real photo come back on hover.
export function Duo({ src, alt, lo = "var(--ink)", hi = "var(--marigold)", sizes = "100vw", priority, position, className = "", style, colour, contrast, brightness, children }: {
  src: string; alt: string; lo?: string; hi?: string; sizes?: string; priority?: boolean; position?: string;
  className?: string; style?: React.CSSProperties; colour?: boolean; contrast?: number; brightness?: number; children?: React.ReactNode;
}) {
  return (
    <div
      className={`duo${colour ? " duo-hover" : ""} ${className}`}
      style={{ "--duo-lo": lo, "--duo-hi": hi, "--duo-k": contrast, "--duo-b": brightness, ...style } as React.CSSProperties}
    >
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectPosition: position }} />
      {children}
    </div>
  );
}
