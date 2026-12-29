import Link from "@/components/motion/TransitionLink";
import { MotionControl } from "@/components/motion/MotionControl";
import { site } from "@/lib/content";
export function Footer(){return <footer className="ed-site-footer"><span className="ed-label">KHOJJ / ALWAYS IN SEARCH.</span><nav aria-label="Footer navigation"><Link href="/research">Research</Link><Link href="/chapters">Originals</Link><Link href="/gatherings">Gatherings</Link><Link href="/artists">Collective</Link><Link href="/about">About Khojj</Link><Link href="/contact">Talk to us ↗</Link><a href={`mailto:${site.email}`}>Email ↗</a><a href={site.instagram} target="_blank" rel="noreferrer">Instagram ↗</a></nav><MotionControl className="ed-motion-toggle"/></footer>}
