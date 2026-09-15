import Link from "next/link";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Layers3,
  Workflow,
  Users,
  Globe2,
} from "lucide-react";

const projects = [
  {
    name: "BrandHub",
    company: "METIS LABS / THE BRANDING CLUB",
    description:
      "From complex operations to one connected platform. Multi-tenant order management, fulfilment, ERP and payments.",
    metric: "100K",
    unit: "read / write operations per second",
    tags: ["SaaS architecture", "ERP integrations"],
    slug: "the-branding-club",
    style: "brand",
    number: "01",
  },
  {
    name: "Koper",
    company: "METIS LABS",
    description:
      "Making enterprise AI spend understandable. Architecture for AI cost governance, provider choice and a self-hosted LLM gateway.",
    metric: "15",
    unit: "AI providers evaluated",
    tags: ["AI governance", "Platform strategy"],
    slug: "metis-labs",
    style: "koper",
    number: "02",
  },
  {
    name: "CeoDekho",
    company: "CO-FOUNDER & CTO",
    description:
      "An AI-native publishing platform with agentic content workflows and cost-conscious, multi-tenant infrastructure.",
    metric: "80%",
    unit: "less content production time",
    tags: ["Agentic AI", "Next.js"],
    slug: "ceodekho",
    style: "ceo",
    number: "03",
  },
];
const faqs = [
  [
    "Who is Deepak Kushwaha?",
    "Deepak Kushwaha is a Mumbai-based CTO and hands-on engineering leader with 9+ years of experience building B2B SaaS. He is Chief Technology Officer at Metis Labs B.V., leading technology strategy and delivery for BrandHub and Koper across the Netherlands and India.",
  ],
  [
    "What does Deepak specialise in?",
    "His work spans multi-tenant SaaS architecture, agentic AI, RAG pipelines, LLM evaluation and cost governance, ERP and payment integrations, and building engineering organisations. His stack includes Python, Django, TypeScript, React, Next.js, AWS and Kubernetes.",
  ],
  [
    "How can we work together?",
    "Get in touch to discuss technology strategy, AI architecture, SaaS engineering or leadership advisory. Engineers can also book a mock interview covering system design, AI and engineering leadership.",
  ],
];

export default function HomeClient() {
  return (
    <div className="portfolio-home">
      <section className="studio-hero wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" /> CTO AT METIS LABS · BUILDER AT HEART
          </div>
          <h1 id="hero-title">
            Turning bold
            <br />
            ideas into
            <br />
            <span>real impact.</span>
          </h1>
          <p className="hero-intro">
            I’m <strong>Deepak Kushwaha.</strong> I build AI-native products,
            <br className="desktop-break" /> scale engineering teams, and make
            complex things work.
          </p>
          <div className="hero-actions">
            <a className="studio-button primary" href="#selected-work">
              Explore my work <ArrowUpRight size={18} />
            </a>
            <a
              className="studio-button secondary"
              href="/Deepak_Kushwaha_Resume_2026.docx"
              download
            >
              Resume <Download size={16} />
            </a>
          </div>
          <div className="hero-location">
            <Globe2 size={14} /> Mumbai, India <span>·</span> Building across
            borders
          </div>
        </div>
        <div
          className="architecture-art"
          role="img"
          aria-label="Illustration of connected product, AI and engineering systems"
        >
          <div className="art-grid" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="art-label">IDEA → ARCHITECTURE → IMPACT</div>
          <div className="core-shadow" />
          <div className="architecture-core">
            <Layers3 strokeWidth={0.8} />
            <span>BUILD. SCALE. REPEAT.</span>
          </div>
          <div className="system-node node-ai">
            <span className="node-icon">✳</span>
            <div>
              <small>INTELLIGENCE LAYER</small>
              <strong>AI-native systems</strong>
            </div>
            <span className="node-dot" />
          </div>
          <div className="system-node node-product">
            <Layers3 size={21} />
            <div>
              <small>PRODUCT LAYER</small>
              <strong>Ideas → production</strong>
            </div>
          </div>
          <div className="system-node node-team">
            <Users size={21} />
            <div>
              <small>PEOPLE LAYER</small>
              <strong>Teams that deliver</strong>
            </div>
          </div>
          <div className="art-coordinate">19.0760° N / 72.8777° E</div>
          <div className="art-caption">
            <span className="status-dot" /> ENGINEERED FOR WHAT’S NEXT
          </div>
        </div>
        <div className="hero-bottom">
          <span>STRATEGY MEETS HANDS-ON ENGINEERING</span>
          <a href="#impact">
            A little further down <ArrowDown size={14} />
          </a>
        </div>
      </section>
      <section className="impact-strip" id="impact" aria-label="Career impact">
        <div className="wrap impact-grid">
          {[
            ["9+", "YEARS BUILDING"],
            ["20+", "PRODUCTS SHIPPED"],
            ["20", "PERSON ENGINEERING ORG"],
            ["5", "VENTURES SHAPED"],
          ].map(([value, label]) => (
            <div key={label}>
              <strong>
                {value}
                <span>↗</span>
              </strong>
              <small>{label}</small>
            </div>
          ))}
        </div>
      </section>
      <section className="company-strip wrap" aria-label="Career organisations">
        <span>A JOURNEY THROUGH</span>
        <div>Metis Labs</div>
        <div>the branding club.</div>
        <div>Intellectyx</div>
        <div>turno</div>
        <div>
          Tally<span className="lime">.</span>
        </div>
      </section>
      <section className="studio-section wrap" id="selected-work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / SELECTED WORK</p>
            <h2>
              Built with purpose.
              <br />
              <span>Measured by impact.</span>
            </h2>
          </div>
          <Link className="text-link" href="/work">
            All case studies <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <Link
              href={`/work/${project.slug}`}
              className={`project-card ${project.style}`}
              key={project.name}
            >
              <div className="project-visual">
                <span className="project-number">
                  {project.number} / PRODUCT ENGINEERING
                </span>
                <div className="product-wordmark">
                  {project.name}
                  <span>↗</span>
                </div>
                <div className="product-lines" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="project-result">
                  <strong>{project.metric}</strong>
                  <span>{project.unit}</span>
                </div>
              </div>
              <div className="project-info">
                <small>{project.company}</small>
                <h3>
                  {project.name}
                  <ArrowUpRight size={21} />
                </h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="studio-section expertise-section">
        <div className="wrap expertise-layout">
          <div>
            <p className="eyebrow">02 / HOW I THINK</p>
            <h2>
              The big picture.
              <br />
              <span>The small details.</span>
            </h2>
            <p className="section-description">
              Great technology connects business ambition with thoughtful
              execution. I work across the whole journey.
            </p>
            <Link className="text-link" href="/about">
              More about me <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="expertise-list">
            {[
              {
                Icon: Workflow,
                title: "AI that earns its place",
                text: "Agentic workflows, RAG and LLM evaluation. Intelligence designed around real problems, with quality and cost built in.",
              },
              {
                Icon: Layers3,
                title: "Architecture for the next chapter",
                text: "Multi-tenant SaaS, event-driven systems and integrations that turn operational complexity into dependable products.",
              },
              {
                Icon: Users,
                title: "People are the multiplier",
                text: "Building teams from zero, raising the hiring bar, and creating career frameworks that help engineers grow.",
              },
            ].map(({ Icon, title, text }, i) => (
              <article key={title}>
                <span className="expertise-icon">
                  <Icon size={22} />
                </span>
                <div>
                  <small>0{i + 1}</small>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <ArrowUpRight size={17} />
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="studio-section wrap journey">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / THE JOURNEY</p>
            <h2>
              Always building.
              <br />
              <span>Always moving forward.</span>
            </h2>
          </div>
          <a
            className="text-link"
            href="https://www.linkedin.com/in/deepak8896484842/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect on LinkedIn <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="career-list">
          {[
            [
              "2026 — NOW",
              "Metis Labs B.V.",
              "Chief Technology Officer",
              "Technology strategy for BrandHub & Koper. Previously Head of Engineering, Jan–Jul 2026.",
            ],
            [
              "2024 — 2026",
              "The Branding Club",
              "Head of Engineering & AI Architect",
              "Built a 20-person engineering organisation and the foundations of BrandHub.",
            ],
            [
              "2017 — 2024",
              "From founder to technical leader",
              "PixelAI · Tally · Wizcommerce · Turno · Intellectyx",
              "Products, platforms and ventures. Nine years of learning by shipping.",
            ],
          ].map(([date, company, role, text]) => (
            <article key={company}>
              <small>{date}</small>
              <div>
                <h3>{company}</h3>
                <p>{role}</p>
              </div>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap mentoring">
        <div>
          <p className="eyebrow">A LITTLE GUIDANCE GOES A LONG WAY</p>
          <h2>
            Your next chapter
            <br />
            starts with a conversation.
          </h2>
          <p>
            Preparing for a senior engineering role? Let’s work through system
            design, AI and leadership in a focused mock interview.
          </p>
        </div>
        <Link className="studio-button primary" href="/mock-interview">
          Book a mock interview <ArrowUpRight size={18} />
        </Link>
      </section>
      <section className="studio-section wrap faq-section">
        <div>
          <p className="eyebrow">04 / A FEW QUICK ANSWERS</p>
          <h2>
            Good questions.
            <br />
            <span>Clear answers.</span>
          </h2>
        </div>
        <div>
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <span>+</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="contact-section wrap">
        <p className="eyebrow">
          <span className="status-dot" /> LET’S MAKE SOMETHING MATTER
        </p>
        <h2>
          Big idea?
          <br />
          <a href="mailto:kdeepakkushwaha@gmail.com">
            Let’s build it. <ArrowUpRight />
          </a>
        </h2>
        <div>
          <a className="text-link" href="mailto:kdeepakkushwaha@gmail.com">
            kdeepakkushwaha@gmail.com <ArrowUpRight size={17} />
          </a>
          <Link className="text-link" href="/hire">
            Start a conversation <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
