import { PageSchema } from "@/components/Seo";
import { pageMetadata, inquirySeo, organizationId, canonicalUrl } from "@/lib/seo";
import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/components/motion/TransitionLink";
import { inquiries } from "@/lib/inquiries";
import { PokkaliOpening, PokkaliAtWork, PokkaliEveryday } from "@/components/refined/PokkaliFieldwork";
import { chapters } from "@/lib/content";
export function generateStaticParams() { return inquiries.map(item => ({ slug: item.slug })); }
export async function generateMetadata({ params }: PageProps<"/research/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const inquiry = inquiries.find(item => item.slug === slug);
  return inquiry ? pageMetadata(inquirySeo(inquiry)) : {};
}
export default function InquiryPage({ params }: PageProps<"/research/[slug]">) {
  return <div className="ed-index-page"><Link href="/research" className="ed-back">← Back to all inquiries</Link><Suspense fallback={<p className="ed-label" role="status">OPENING INQUIRY…</p>}><InquiryContent params={params} /></Suspense></div>;
}
async function InquiryContent({ params }: Pick<PageProps<"/research/[slug]">, "params">) {
  const { slug } = await params;
  const inquiry = inquiries.find(item => item.slug === slug);
  if (!inquiry) notFound();
  const project = chapters.find(item => item.slug === inquiry.projectSlug);
  return <>
    <PageSchema page={inquirySeo(inquiry)} entity={{ "@type": "CreativeWork", name: inquiry.title, description: inquiry.summary, url: canonicalUrl(`/research/${inquiry.slug}/`), creator: { "@id": organizationId } }} />
    <header className="ed-section-heading ed-detail-heading"><span className="ed-label">RESEARCH / {inquiry.stage}</span><h1>{inquiry.title}</h1><div className="ed-heading-context"><p>{inquiry.summary}</p><span className="ed-label">{inquiry.category.toUpperCase()}</span></div></header>
    {inquiry.slug === "pokkali-rice" && <PokkaliOpening />}
    <section className="ed-inquiry-intro"><span className="ed-small-eye" aria-hidden="true" /><div><span className="ed-label">THE INQUIRY</span><p>{inquiry.description}</p></div></section>
    {inquiry.slug === "pokkali-rice" && <PokkaliAtWork />}
    {project && <section className="ed-research-documentation"><div className="ed-chapter-label"><span>DOCUMENTATION / {project.name.toUpperCase()}</span><span>PART OF THE POKKALI RICE INQUIRY</span></div><h2>{project.question}</h2><div className="ed-reading-copy">{project.body.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</div><details className="ed-disclosure"><summary>Collaborators & references <span>↗</span></summary><div><dl>{project.credits.map(([role,name])=><div key={role}><dt>{role}</dt><dd>{name}</dd></div>)}</dl>{project.links.map(link=><a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div></details></section>}
    {inquiry.slug === "pokkali-rice" && <PokkaliEveryday />}
    <section className="ed-field-notes" aria-label="Field notes"><span className="ed-label">FIELD NOTES / AN OPEN RECORD</span>{inquiry.notes.length ? inquiry.notes.map(note=><article key={note.id}><h2>{note.title}</h2><p>{note.body}</p></article>) : <p>New notes and documentation will appear here as the inquiry develops.</p>}</section>
    <Link href="/research" className="ed-primary-cta">EXPLORE THE OTHER INQUIRIES <span>↗</span></Link>
  </>;
}

export const dynamicParams = false;
