/**
 * Case studies. Roles, dates and numbers follow Deepak's resume (Nov 2026).
 * Slugs are unchanged from the previous site so existing URLs keep working.
 */

export type CaseStudy = {
  slug: string
  company: string
  product?: string
  role: string
  dateRange: string
  category: string
  companyUrl?: string
  tagline: string
  overview: string
  highlights: string[]
  metrics: { value: string; label: string }[]
  stack: string[]
  featured?: boolean
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'metis-labs',
    company: 'Metis Labs B.V. (The Branding Club)',
    product: 'BrandHub, Koper & Metis Engine',
    role: 'AI Architect & CTO',
    dateRange: 'Jan 2026 – Present',
    category: 'AI-native B2B SaaS',
    companyUrl: 'https://metislabs.eu/',
    tagline: 'Two live SaaS products, an agentic delivery pipeline and a cost-governed AI stack, led as CTO.',
    overview:
      'Metis Labs B.V. is a Netherlands software company carved out of The Branding Club. I joined the carve-out as Head of Engineering in January 2026 and became Chief Technology Officer in July 2026, reporting to the CEO and board. I own technology strategy, architecture, security and delivery for BrandHub, a multi-tenant order management platform, and Koper, an AI spend management product, and lead around 20 engineers, QA and DevOps across the Netherlands and India.',
    highlights: [
      'Built Metis Engine, an agentic SDLC pipeline that takes a ticket through spec, agent build, generated QA and a validation agent. 92–95% of agent-built features pass client validation, and delivery is 4–5× faster.',
      'Architected the AI knowledge layer: taxonomy and ontology design, a knowledge graph linked to vector search, and RAG over live production data with grounded, cited answers.',
      'Run a cost-governed AI stack: intent routing ahead of LLM calls, open-weight small language models on our own GPUs, a BYOK LiteLLM gateway, and LLM evaluation and observability.',
      'Rolled out the Claude Code agent platform, covering the engineering constitution, subagents, slash commands and a headless runner, for ticket-to-PR automation.',
      'Led the engineering, QA and DevOps organisation through the carve-out: hiring, 1:1s, goals and performance reviews for about 20 people.',
      'Built the DevOps and Cloud career framework and Metis Academy, a 12-week graduate-to-production-engineer programme.',
      'Ran a GDPR-constrained data remediation with zero customer impact, and delivered ERP and payments integrations with Exact Online, Auditvize, Mollie and SEPA Direct Debit.',
    ],
    metrics: [
      { value: '92–95%', label: 'Agent-built features passing client validation' },
      { value: '4–5×', label: 'Faster delivery' },
      { value: '~20', label: 'Engineers, QA and DevOps led' },
      { value: '2', label: 'Live SaaS products owned' },
    ],
    stack: ['Claude Code', 'LangGraph', 'Knowledge graphs', 'pgvector', 'LiteLLM', 'Open-weight SLMs', 'Python', 'TypeScript', 'PostgreSQL', 'Kubernetes'],
    featured: true,
  },
  {
    slug: 'the-branding-club',
    company: 'The Branding Club',
    product: 'BrandHub',
    role: 'Head of Engineering & AI Architect',
    dateRange: 'Jul 2024 – Jan 2026',
    category: 'B2B SaaS · AI content',
    tagline: 'Built the engineering team from zero to 20 and architected BrandHub, load-tested to 100K operations per second.',
    overview:
      'I built the engineering, QA and DevOps team from zero to 20 and architected BrandHub, the platform that was later carved out into Metis Labs B.V. The work covered the microservices backend, the AI content and SKU-generation layer, and the evaluation tooling that kept quality and token cost under control.',
    highlights: [
      'Designed the RAG and LLM content and SKU-generation layer with GPT-4 and Claude on a product taxonomy, cutting manual content effort by 70%.',
      'Added LangSmith and Helicone evaluations for quality, hallucinations and token cost.',
      'Built a microservices backend load-tested to 100K read/write operations per second and 100K SKUs per batch, using multiprocessing, queue-based workers and sharding.',
      'Hired and led a 20-person engineering, QA and DevOps team from the first engineer.',
    ],
    metrics: [
      { value: '100K/s', label: 'Read/write operations in load tests' },
      { value: '100K', label: 'SKUs per batch' },
      { value: '70%', label: 'Less manual content effort' },
      { value: '0 → 20', label: 'Team built' },
    ],
    stack: ['GPT-4', 'Claude', 'RAG', 'LangSmith', 'Helicone', 'Python', 'PostgreSQL', 'Kafka', 'AWS', 'Kubernetes'],
    featured: true,
  },
  {
    slug: 'ceodekho',
    company: 'Ceodekho',
    role: 'Co-founder & CTO',
    dateRange: 'Dec 2023 – Jun 2024',
    category: 'AI SaaS · 0-to-1',
    tagline: 'An AI-native publishing platform with agentic content workflows that cut production time by 80%.',
    overview:
      'Ceodekho is an AI-native SaaS blogging platform I co-founded and led as CTO. Content teams used LLM pipelines and agentic workflows to produce search-ready posts at scale. I owned the stack from architecture to deployment.',
    highlights: [
      'Built the agentic content pipeline, from research and outline to draft and edit, reducing content production time by 80% against manual writing.',
      'Engineered technical SEO into the platform: structured data, canonical tags, sitemap generation and meta automation, reaching PageSpeed 99+ on desktop and 90+ on mobile.',
      'Designed multi-tenant architecture with per-tenant usage quotas, model routing by task and token budget alerts.',
      'Built subscription billing with tiered plans and a free trial.',
    ],
    metrics: [
      { value: '80%', label: 'Content production time saved' },
      { value: '99+', label: 'PageSpeed, desktop' },
      { value: '90+', label: 'PageSpeed, mobile' },
      { value: '0 → 1', label: 'Co-founded and built' },
    ],
    stack: ['LLM agents', 'Prompt chaining', 'Next.js', 'TypeScript', 'Python', 'Django', 'PostgreSQL', 'Cloudflare'],
    featured: true,
  },
  {
    slug: 'khaatadekho',
    company: 'Khaatadekho',
    role: 'Founder',
    dateRange: 'Nov 2023 – Jun 2024',
    category: 'CRM SaaS · 0-to-1',
    tagline: 'A lightweight CRM for Indian small businesses with AI-assisted lead scoring, built and sold solo.',
    overview:
      'Khaatadekho is a CRM I founded and built from scratch as a lightweight alternative to enterprise CRMs for Indian small and medium businesses. I handled product research, backend, frontend, AI integration and client acquisition.',
    highlights: [
      'Built contact management, a deal pipeline, activity tracking and email and call logging.',
      'Integrated AI-assisted lead scoring that reads notes and interaction history, reducing manual CRM data entry by 60%.',
      'Designed a rule-based automation engine for follow-ups and task creation.',
      'Grew to 10+ stable paying clients and ₹80,000 average monthly revenue through direct outreach and referrals.',
    ],
    metrics: [
      { value: '10+', label: 'Paying clients' },
      { value: '₹80K', label: 'Average monthly revenue' },
      { value: '60%', label: 'Less CRM data entry' },
      { value: 'Solo', label: 'Founder build' },
    ],
    stack: ['LLM APIs', 'Python', 'Django', 'React', 'TypeScript', 'PostgreSQL', 'AWS'],
  },
  {
    slug: 'intellectyx',
    company: 'Intellectyx',
    role: 'Technical Lead',
    dateRange: 'Jan 2024 – Jun 2024',
    category: 'Enterprise SaaS · US clients',
    tagline: 'Led four cross-functional teams building SaaS products for US enterprise clients.',
    overview:
      'At Intellectyx, working remotely for US clients, I led four cross-functional teams and owned requirements, design, delivery and executive communication.',
    highlights: [
      'Designed a vector-embedding recommendation engine that lifted learner engagement by 40%.',
      'Introduced AI-assisted tooling that raised team productivity by 35%.',
      'The programme contributed to $2M in client revenue.',
    ],
    metrics: [
      { value: '40%', label: 'Higher learner engagement' },
      { value: '35%', label: 'Productivity gain' },
      { value: '$2M', label: 'Client revenue contribution' },
      { value: '4', label: 'Teams led' },
    ],
    stack: ['Vector embeddings', 'Recommendation systems', 'AI-assisted tooling', 'SaaS'],
  },
  {
    slug: 'turno',
    company: 'Turno',
    role: 'Technical Lead, Founding Team',
    dateRange: 'Jul 2022 – Dec 2023',
    category: 'EV marketplace',
    tagline: 'Took paid-traffic conversion from 1% to 25% and owned the Agent App and Early Warning System.',
    overview:
      'On the founding team at Turno in Bengaluru, I led engineering for a Facebook and Google partnership and owned backend, frontend and DevOps for the Agent App and the Early Warning System. I was named Best Performer in Engineering twice.',
    highlights: [
      'Built dynamic deployment of 20 tailored landing pages, moving conversion from 1% to 25%.',
      'Integrated LLM-assisted personalisation to reduce customer acquisition cost.',
      'Owned the Agent App and Early Warning System across backend, frontend and DevOps.',
    ],
    metrics: [
      { value: '1% → 25%', label: 'Conversion' },
      { value: '20', label: 'Tailored landing pages' },
      { value: '2×', label: 'Best Performer, Engineering' },
    ],
    stack: ['Backend', 'Frontend', 'DevOps', 'LLM personalisation', 'Landing-page automation'],
  },
  {
    slug: 'wizcommerce',
    company: 'Sourcewiz (now WizCommerce)',
    role: 'Senior Software Engineer, Founding Team',
    dateRange: 'Sep 2021 – Jul 2022',
    category: 'B2B SaaS',
    tagline: 'Cut B2B customer onboarding from 10 days to 1 with onboarding automation.',
    overview:
      'As a founding-team engineer at Sourcewiz, now WizCommerce, I built onboarding automation and led three to four engineers to ship the Customer App to production.',
    highlights: [
      'Onboarding automation reduced B2B customer onboarding from 10 days to 1.',
      'Led 3–4 engineers to ship the Customer App to production.',
    ],
    metrics: [
      { value: '10 → 1', label: 'Days to onboard a customer' },
      { value: '3–4', label: 'Engineers led' },
    ],
    stack: ['Onboarding automation', 'Customer App', 'B2B SaaS'],
  },
  {
    slug: 'tally-solutions',
    company: 'Tally Solutions',
    role: 'Software Development Engineer II, I & Trainee',
    dateRange: 'Jul 2019 – Sep 2021',
    category: 'Enterprise software',
    tagline: 'Code design for TallyPrime 1.x and GST web components, and R&D on WhatsApp and payment-gateway integration.',
    overview:
      'At Tally Solutions I worked on code design for TallyPrime 1.x and the GST web components, and led research and development on WhatsApp and payment-gateway integration. I received the Super Coder, Spot and Rookie awards.',
    highlights: [
      'Code design for TallyPrime 1.x and GST web components.',
      'Led R&D on WhatsApp and payment-gateway integration.',
      'Super Coder, Spot and Rookie awards.',
    ],
    metrics: [
      { value: '3', label: 'Engineering awards' },
      { value: 'TallyPrime 1.x', label: 'Core product work' },
    ],
    stack: ['TallyPrime', 'GST web components', 'Payment gateways', 'WhatsApp integration'],
  },
  {
    slug: 'pixelai',
    company: 'PixelAI.in',
    role: 'Co-founder & Engineering Lead',
    dateRange: '2017 – 2019',
    category: 'Software consultancy',
    tagline: 'A software consultancy co-founded at university that shipped 10+ products for paying clients.',
    overview:
      'I co-founded PixelAI.in alongside my B.Tech and ran it as engineering lead. We shipped more than ten products for paying clients.',
    highlights: [
      'Shipped 10+ products for paying clients while at university.',
    ],
    metrics: [
      { value: '10+', label: 'Products shipped for clients' },
      { value: '2017–19', label: 'Run alongside B.Tech' },
    ],
    stack: ['Full-stack web', 'Client delivery'],
  },
]

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug)
}
