import Link from "@/components/motion/TransitionLink";
export function GatheringBrandInvite() {
  return <section className="ed-brand-invitation" id="work-with-us" aria-labelledby="brand-heading">
    <div className="ed-chapter-label"><span>FOR BRANDS & COLLABORATORS</span><span>FROM IDEA TO EXPERIENCE</span></div>
    <h2 id="brand-heading">BRING AN IDEA<br />TO THE TABLE.</h2>
    <div className="ed-brand-body"><p>We collaborate with brands, artists, and institutions on projects of shared interest. Together, we explore how a story can become a gathering people take part in.</p><div className="ed-scope"><span className="ed-label">WHAT WE CAN SHAPE TOGETHER</span><ul><li>Brand dinners & cultural gatherings</li><li>Research & concept development</li><li>Food, art & spatial storytelling</li><li>Creative direction & production</li></ul></div></div>
    <details className="ed-brand-brief"><summary className="ed-primary-cta">LET’S MAKE SOMETHING HAPPEN <span>↗</span></summary><div className="ed-brief"><h3>Start with a conversation.</h3><p>Tell us about your brand, the people you want to bring together, and the idea you’re exploring. If you have a place, date, or scale in mind, bring that too.</p><Link href="/contact">START A CONVERSATION ↗</Link><span className="ed-label">A CONVERSATION COMES BEFORE A FIXED FORMAT.</span></div></details>
  </section>;
}
