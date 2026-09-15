import { ArrowUpRight } from "lucide-react";
export default function AboutHero() {
  return (
    <section className="about-studio-hero wrap">
      <p className="eyebrow">THE PERSON BEHIND THE PRODUCTS</p>
      <h1>
        Curious by nature.
        <br />
        <span className="lime">Builder by choice.</span>
      </h1>
      <p>
        I’m Deepak Kushwaha, CTO at Metis Labs. I connect technology strategy,
        hands-on engineering and people to build products that work at scale.
      </p>
      <a
        className="text-link"
        href="/Deepak_Kushwaha_Resume_2026.docx"
        download
      >
        Explore my resume <ArrowUpRight size={17} />
      </a>
    </section>
  );
}
