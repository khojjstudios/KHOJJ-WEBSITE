import Image from "next/image";

type Props = { src: string; alt: string; ratio?: "169" | "45" | "11"; sizes?: string; priority?: boolean; caption?: string; position?: string };

export function Photo({ src, alt, ratio = "169", sizes = "(max-width: 760px) 100vw, 50vw", priority, caption, position }: Props) {
  return (
    <figure>
      <div className={`frame ratio-${ratio}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectPosition: position }} />
      </div>
      {caption && <figcaption className="caption label-s muted">{caption}</figcaption>}
    </figure>
  );
}
