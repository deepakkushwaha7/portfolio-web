/**
 * Productised offers and their starting prices.
 *
 * PRICING IS SET HERE AND ONLY HERE. Every card, service page and Offer schema
 * reads from this file, so changing a number below changes it everywhere.
 */

export type Offer = {
  slug: string
  name: string
  short: string
  audience: string
  priceUSD: number
  priceINR: number
  /** Appended after the price, e.g. "/month". Empty for one-off builds. */
  unit: string
  timeline: string
  headline: string
  summary: string
  includes: string[]
  process: { step: string; detail: string }[]
  goodFor: string[]
  notFor: string
  faqs: { q: string; a: string }[]
  keywords: string[]
  relatedExpertise: string[]
}

export const OFFERS: Offer[] = [
  {
    slug: 'launch-website',
    name: 'Launch website',
    short: 'A fast, search-ready marketing site that makes a small business look established.',
    audience: 'Founders, consultants and local businesses',
    priceUSD: 299,
    priceINR: 24999,
    unit: '',
    timeline: '5–7 days',
    headline: 'A website that loads instantly and gets found',
    summary:
      'Up to five pages, written and designed around what you sell, built on the same stack as this site. Server-rendered, structured for search engines and AI assistants, and handed over with full ownership of the code and domain.',
    includes: [
      'Up to 5 pages: home, about, services, pricing, contact',
      'Mobile-first design in your brand colours and type',
      'SEO foundation: metadata, structured data, sitemap, fast Core Web Vitals',
      'Contact routed to your email, phone or WhatsApp',
      'Deployed on your own hosting account, with the repo in your name',
    ],
    process: [
      { step: 'Brief', detail: 'A 30-minute call and a short questionnaire about your offer and customers.' },
      { step: 'First build', detail: 'A working site on a preview link within three days.' },
      { step: 'Revise', detail: 'Two rounds of changes on copy, layout and imagery.' },
      { step: 'Launch', detail: 'Domain connected, search console set up, handover call.' },
    ],
    goodFor: ['Service businesses that need to look credible this month', 'Founders validating an idea before building the product'],
    notFor: 'Online stores with large catalogues, or sites that need logins and dashboards. Those are web apps.',
    faqs: [
      {
        q: 'What does the starting price cover?',
        a: 'A five-page site with design, build, SEO setup and deployment. Extra pages, custom illustration, copywriting from scratch or a blog with a content system are quoted separately before work starts.',
      },
      {
        q: 'Who owns the site?',
        a: 'You do. The code lives in your repository and the site runs on your hosting account. There is no lock-in and no monthly fee to me.',
      },
    ],
    keywords: ['affordable website development', 'small business website', 'Next.js website developer', 'landing page developer India'],
    relatedExpertise: ['agentic-sdlc'],
  },
  {
    slug: 'web-app-mvp',
    name: 'Web app MVP',
    short: 'Your idea as a working product with logins, payments and a real database.',
    audience: 'Startup founders and operators replacing spreadsheets',
    priceUSD: 999,
    priceINR: 79999,
    unit: '',
    timeline: '2–4 weeks',
    headline: 'From idea to a product people can log in to',
    summary:
      'A scoped first version of your web application: authentication, your core workflow, an admin view and payments if you need them. Built to be extended, not thrown away, and deployed with cost limits set from day one.',
    includes: [
      'Written scope with a fixed price before any code',
      'Sign-up and login, roles and permissions',
      'One core workflow done properly, end to end',
      'Admin panel to manage users and data',
      'Payments (Stripe, Razorpay or Mollie) when the product needs them',
      'Automated tests on the critical path and a deploy pipeline',
    ],
    process: [
      { step: 'Scope', detail: 'We cut the idea down to the one workflow that proves it. You get a written spec and a fixed quote.' },
      { step: 'Build', detail: 'Working software on a preview link every few days, not a big reveal at the end.' },
      { step: 'Harden', detail: 'Tests, security review, real-login QA on the flows your users will touch.' },
      { step: 'Launch', detail: 'Production deploy, monitoring, handover documentation and a recorded walkthrough.' },
    ],
    goodFor: ['Founders who need a real product to show customers or investors', 'Teams running operations on spreadsheets and email'],
    notFor: 'Products that need months of discovery before anyone can say what the first version is. Start with a paid scoping session instead.',
    faqs: [
      {
        q: 'How can a web app start at this price?',
        a: 'Two reasons. The scope is cut to one core workflow, and I build with an agentic delivery pipeline: agents write and test against a written spec while I review the architecture and every merge. At Metis Labs the same approach made delivery four to five times faster.',
      },
      {
        q: 'What happens after launch?',
        a: 'You own the code and can take it to any developer. If you want me to keep building, we agree a monthly retainer or price each new feature separately.',
      },
    ],
    keywords: ['MVP development', 'affordable web app development', 'startup MVP developer', 'SaaS MVP India'],
    relatedExpertise: ['agentic-sdlc', 'ai-agents'],
  },
  {
    slug: 'mobile-app',
    name: 'Mobile app',
    short: 'One codebase, both stores: an iOS and Android app with a backend behind it.',
    audience: 'Businesses that need to be on the customer’s phone',
    priceUSD: 1499,
    priceINR: 119999,
    unit: '',
    timeline: '3–6 weeks',
    headline: 'iOS and Android from a single build',
    summary:
      'A cross-platform mobile app with the backend, push notifications and store submission handled. One codebase keeps the cost down and means every later change ships to both platforms at once.',
    includes: [
      'iOS and Android apps from one cross-platform codebase',
      'Backend API and database',
      'Login, push notifications and offline-tolerant screens',
      'App Store and Play Store submission, including listings',
      'Crash reporting and a release process you can run yourself',
    ],
    process: [
      { step: 'Scope', detail: 'Screens, flows and the data behind them, agreed in writing with a fixed quote.' },
      { step: 'Build', detail: 'Test builds on your own phone from the first week.' },
      { step: 'Harden', detail: 'Device testing, performance checks and store-policy review.' },
      { step: 'Release', detail: 'Store submission, review follow-up and handover.' },
    ],
    goodFor: ['Booking, ordering, field-team and customer-loyalty apps', 'Existing web products that need a mobile companion'],
    notFor: 'Games, or apps that depend on heavy native graphics or custom hardware integrations.',
    faqs: [
      {
        q: 'Are store fees included?',
        a: 'No. Apple charges 99 US dollars a year and Google a one-off 25 US dollars for developer accounts. Those accounts are registered in your name so you own the listing.',
      },
      {
        q: 'Can you add AI features to the app?',
        a: 'Yes. Assistants, search over your own content and document understanding are common additions, and they are priced with a hard spend cap on model usage so the running cost stays predictable.',
      },
    ],
    keywords: ['affordable mobile app development', 'iOS and Android app development India'],
    relatedExpertise: ['agentic-sdlc'],
  },
  {
    slug: 'ai-agent',
    name: 'Custom AI agent',
    short: 'An agent that does a real job in your business, grounded in your own data.',
    audience: 'Teams with a repetitive, knowledge-heavy workflow',
    priceUSD: 1499,
    priceINR: 119999,
    unit: '',
    timeline: '2–4 weeks',
    headline: 'An AI agent that knows your business and does the work',
    summary:
      'One well-defined job, automated properly: support answers with citations, lead qualification, document processing, internal knowledge search. Built with guardrails, human approval where it matters, an evaluation suite and a ceiling on what it can spend.',
    includes: [
      'One agent for one clearly defined workflow',
      'Grounding in your documents and systems, with cited answers',
      'Tool use: your CRM, helpdesk, database or internal APIs',
      'Guardrails and human-in-the-loop approval for risky actions',
      'An evaluation set so quality is measured, not assumed',
      'Usage dashboard and a hard monthly spend cap',
    ],
    process: [
      { step: 'Pick the job', detail: 'We choose the workflow with the clearest payoff and define what a correct result looks like.' },
      { step: 'Ground it', detail: 'Your knowledge is structured and indexed so the agent answers from facts, not guesses.' },
      { step: 'Evaluate', detail: 'The agent is scored against real examples before anyone depends on it.' },
      { step: 'Deploy', detail: 'Shipped into the tool your team already uses, with monitoring and cost limits.' },
    ],
    goodFor: ['Support and sales teams answering the same questions daily', 'Operations teams moving data between systems by hand'],
    notFor: 'A general chatbot with no specific job. Agents earn their cost when the task and the success measure are both concrete.',
    faqs: [
      {
        q: 'What does it cost to run after it is built?',
        a: 'Model usage is billed by the provider and depends on volume. I route simple requests away from large models and set a hard cap, so you get a monthly estimate before launch and no surprise bill.',
      },
      {
        q: 'Will it make things up?',
        a: 'Answers are grounded in your own sources and returned with citations, and the agent is tested against an evaluation set before launch. Where an answer cannot be supported, it is built to say so and hand over to a person.',
      },
    ],
    keywords: ['custom AI agent development', 'hire AI agent developer', 'AI chatbot for business', 'RAG assistant development'],
    relatedExpertise: ['ai-agents', 'rag-systems', 'llmops-cost-governance'],
  },
  {
    slug: 'knowledge-graph-sprint',
    name: 'Knowledge graph sprint',
    short: 'Your domain modelled as an ontology and a working graph your AI can reason over.',
    audience: 'Companies whose AI gives vague or inconsistent answers',
    priceUSD: 2999,
    priceINR: 249999,
    unit: '',
    timeline: '2–3 weeks',
    headline: 'Give your AI a model of your business',
    summary:
      'A focused engagement that turns scattered product, customer and process data into a taxonomy, an ontology and a knowledge graph linked to vector search. The result is retrieval that understands relationships, which is what separates a demo from an assistant people trust.',
    includes: [
      'Domain workshop and a written taxonomy',
      'Ontology: entities, relationships and the rules between them',
      'A working knowledge graph loaded with your data',
      'Graph linked to vector search for hybrid retrieval',
      'Before-and-after evaluation on your own questions',
      'Architecture document your team can build on',
    ],
    process: [
      { step: 'Model', detail: 'Workshops with the people who know the domain, turned into a taxonomy and ontology.' },
      { step: 'Load', detail: 'Pipelines that populate the graph from your real systems.' },
      { step: 'Connect', detail: 'Graph and vector retrieval combined behind one query layer.' },
      { step: 'Prove', detail: 'Measured against a baseline on questions that matter to you.' },
    ],
    goodFor: ['Catalogue, compliance and operations data with many relationships', 'Teams whose RAG system plateaued on answer quality'],
    notFor: 'Small document sets where plain search already answers the question well.',
    faqs: [
      {
        q: 'Do we need a graph database?',
        a: 'Not always. For many teams the ontology matters more than the engine, and PostgreSQL can carry the graph. Where the queries need it I use Neo4j. The recommendation comes with the reasoning and the running cost.',
      },
      {
        q: 'What do we have at the end?',
        a: 'A running graph on your infrastructure, the pipelines that keep it current, a retrieval layer your applications can call, and evaluation results showing the change in answer quality.',
      },
    ],
    keywords: ['knowledge graph consultant', 'ontology design consultant', 'GraphRAG consultant', 'enterprise knowledge graph development'],
    relatedExpertise: ['knowledge-graphs-ontology', 'rag-systems'],
  },
  {
    slug: 'ai-partner',
    name: 'AI partner',
    short: 'A senior AI architect on call for your roadmap, architecture and team.',
    audience: 'Founders and CTOs who need senior AI judgment without a full-time hire',
    priceUSD: 2500,
    priceINR: 199999,
    unit: '/month',
    timeline: 'Monthly, cancel anytime',
    headline: 'Your fractional AI architect',
    summary:
      'Ongoing access to someone who designs and ships production AI for a living. I review architecture, set up evaluation and cost controls, unblock your engineers and tell you plainly which AI ideas are worth building.',
    includes: [
      'Weekly working session with you or your engineering team',
      'Architecture and code review on AI features',
      'Model, vendor and build-versus-buy decisions with costs attached',
      'Evaluation, observability and spend governance set up',
      'Hiring support: role design and technical interviews',
      'Async access for questions between sessions',
    ],
    process: [
      { step: 'Audit', detail: 'Two weeks understanding your product, data, team and current AI work.' },
      { step: 'Plan', detail: 'A prioritised roadmap: what to build, what to buy, what to drop.' },
      { step: 'Build with you', detail: 'Weekly sessions, reviews and hands-on help where it is faster.' },
      { step: 'Measure', detail: 'Quality, latency and cost tracked so progress is visible.' },
    ],
    goodFor: ['Startups adding AI to an existing product', 'Engineering teams adopting agentic development'],
    notFor: 'Teams looking for extra hands on a backlog. A fixed-price build is a better fit for that.',
    faqs: [
      {
        q: 'How much time does the retainer include?',
        a: 'The starting tier covers a weekly session, reviews and async support, roughly ten hours a month. Larger commitments are scoped individually.',
      },
      {
        q: 'Do you write code or only advise?',
        a: 'Both. I still write code every day, so where a prototype or a reference implementation is the fastest way to settle a decision, I build it.',
      },
    ],
    keywords: ['fractional CTO', 'fractional AI architect', 'AI consultant for startups', 'hire AI architect'],
    relatedExpertise: ['ai-agents', 'llmops-cost-governance', 'agentic-sdlc'],
  },
]

export const DISCOVERY_CALL = {
  name: 'Discovery call',
  detail: '30 minutes, free. You leave with a scope outline and a price range, whether or not we work together.',
}

export const MOCK_INTERVIEW_PRICE_INR = 499

export function getOffer(slug: string): Offer | undefined {
  return OFFERS.find((offer) => offer.slug === slug)
}

export function formatUSD(value: number): string {
  return `$${value.toLocaleString('en-US')}`
}

export function formatINR(value: number): string {
  return `₹${value.toLocaleString('en-IN')}`
}

export function priceLabel(offer: Offer): string {
  return `${formatUSD(offer.priceUSD)}${offer.unit}`
}
