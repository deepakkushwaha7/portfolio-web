import type { CSSProperties, ReactNode } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Bot,
  Box,
  Building2,
  Check,
  ClipboardCheck,
  Cpu,
  Database,
  GitCommitHorizontal,
  Hand,
  ListFilter,
  Mail,
  MessageCircleQuestion,
  MessageSquare,
  Network,
  OctagonX,
  Quote,
  Repeat,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Split,
  X,
  type LucideIcon,
} from 'lucide-react'

/**
 * Figures for "AI system design for developers". Same contract as
 * ArticleFigures: the markup is the finished state, and elements with
 * .sd-step reveal in order of --i once the figure is armed and played
 * (globals.css, "System design figures"). All example data is fictional.
 */

export type Vars = CSSProperties & Record<`--${string}`, string | number>
export const at = (i: number): Vars => ({ '--i': i })

export function Card({
  icon: Icon,
  title,
  note,
  i,
  tone,
  children,
}: {
  icon: LucideIcon
  title: string
  note?: string
  i: number
  tone?: 'accent' | 'stop'
  children?: ReactNode
}) {
  return (
    <div className={`sd-card sd-step${tone ? ` is-${tone}` : ''}`} style={at(i)}>
      <span className="sd-card-head">
        <Icon size={18} aria-hidden="true" />
        <b>{title}</b>
      </span>
      {note && <small>{note}</small>}
      {children}
    </div>
  )
}

export function Down({ i, children }: { i: number; children?: ReactNode }) {
  return (
    <div className="sd-down sd-step" style={at(i)}>
      <ArrowDown size={16} aria-hidden="true" />
      {children && <span>{children}</span>}
    </div>
  )
}

/* ─── Five layers ─────────────────────────────────────────────────────────── */

const LAYERS: { name: string; note: string; icon: LucideIcon }[] = [
  { name: 'Structure', note: 'Ontology and knowledge graph: what exists and how it relates', icon: Network },
  { name: 'Retrieval', note: 'Vector search plus graph expansion, with sources', icon: Search },
  { name: 'Routing', note: 'Classify the request before any large model runs', icon: Split },
  { name: 'Agents', note: 'Plan, act, check, with approval for anything irreversible', icon: Bot },
  { name: 'Evaluation', note: 'A test suite that gates every release', icon: ClipboardCheck },
]

function FiveLayers() {
  return (
    <div className="sd sd-layers">
      <Card icon={Box} title="Demo" note="One prompt, one model, clean data" i={0} />
      <Down i={0.5}>What the demo skipped</Down>
      {LAYERS.map((layer, index) => (
        <div key={layer.name} className="sd-layer sd-step" style={at(1 + index * 0.9)}>
          <span className="sd-num">{index + 1}</span>
          <layer.icon size={18} aria-hidden="true" />
          <b>{layer.name}</b>
          <small>{layer.note}</small>
        </div>
      ))}
      <Down i={5.6} />
      <Card icon={Building2} title="Product" note="Grounded, costed, safe, measured" i={6} tone="accent" />
    </div>
  )
}

/* ─── Taxonomy, ontology, knowledge graph ─────────────────────────────────── */

type Node = { x: number; y: number; w: number; h: number; name: string; sub?: string }

function SvgNode({ node, kind, i }: { node: Node; kind: 'tax' | 'type' | 'record'; i: number }) {
  return (
    <g className={`sd-node sd-node-${kind}`} style={at(i)}>
      <rect x={node.x - node.w / 2} y={node.y - node.h / 2} width={node.w} height={node.h} rx="8" />
      <text x={node.x} y={node.sub ? node.y - 2 : node.y + 4.5} textAnchor="middle" className="sd-node-name">
        {node.name}
      </text>
      {node.sub && (
        <text x={node.x} y={node.y + 12} textAnchor="middle" className="sd-node-sub">
          {node.sub}
        </text>
      )}
    </g>
  )
}

function SvgEdge({ d, label, lx, ly, i, marker }: { d: string; label?: string; lx?: number; ly?: number; i: number; marker?: string }) {
  return (
    <g className="sd-edge" style={at(i)}>
      <path d={d} pathLength={1} markerEnd={marker ? `url(#${marker})` : undefined} />
      {label && (
        <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" className="sd-edge-label">
          {label}
        </text>
      )}
    </g>
  )
}

function Arrowhead({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" className="sd-marker" />
      </marker>
    </defs>
  )
}

const TAX: Record<string, Node> = {
  product: { x: 180, y: 18, w: 84, h: 28, name: 'Product' },
  hardware: { x: 90, y: 88, w: 84, h: 28, name: 'Hardware' },
  software: { x: 270, y: 88, w: 84, h: 28, name: 'Software' },
  laptop: { x: 46, y: 158, w: 78, h: 28, name: 'Laptop' },
  phone: { x: 134, y: 158, w: 78, h: 28, name: 'Phone' },
  crm: { x: 270, y: 158, w: 78, h: 28, name: 'CRM' },
}

const link = (from: Node, to: Node) => `M${from.x} ${from.y + from.h / 2} L${to.x} ${to.y - to.h / 2}`

function Taxonomy({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 360 176" className="sd-svg" aria-hidden="true">
      <SvgEdge d={link(TAX.product, TAX.hardware)} i={i + 0.6} />
      <SvgEdge d={link(TAX.product, TAX.software)} i={i + 0.6} />
      <SvgEdge d={link(TAX.hardware, TAX.laptop)} i={i + 1.2} />
      <SvgEdge d={link(TAX.hardware, TAX.phone)} i={i + 1.2} />
      <SvgEdge d={link(TAX.software, TAX.crm)} i={i + 1.2} />
      <SvgNode node={TAX.product} kind="tax" i={i + 0.3} />
      <SvgNode node={TAX.hardware} kind="tax" i={i + 0.9} />
      <SvgNode node={TAX.software} kind="tax" i={i + 0.9} />
      <SvgNode node={TAX.laptop} kind="tax" i={i + 1.5} />
      <SvgNode node={TAX.phone} kind="tax" i={i + 1.5} />
      <SvgNode node={TAX.crm} kind="tax" i={i + 1.5} />
    </svg>
  )
}

/** The ontology and the knowledge graph share one layout: types, then records in their place. */
function Square({
  id,
  names,
  kind,
  contains,
  i,
}: {
  id: string
  names: [Node['name'], string | undefined][]
  kind: 'type' | 'record'
  contains: string
  i: number
}) {
  const [customer, order, company, product] = [
    [62, 24],
    [298, 24],
    [62, 154],
    [298, 154],
  ].map(([x, y], index) => ({ x, y, w: 112, h: 40, name: names[index][0], sub: names[index][1] }))
  return (
    <svg viewBox="0 0 360 178" className="sd-svg" aria-hidden="true">
      <Arrowhead id={id} />
      <SvgEdge d="M118 24 L242 24" label="PLACES" lx={180} ly={24} i={i + 0.7} marker={id} />
      <SvgEdge d="M298 44 L298 134" label={contains} lx={298} ly={89} i={i + 1.1} marker={id} />
      <SvgEdge d="M62 44 L62 134" label="BELONGS_TO" lx={62} ly={89} i={i + 1.1} marker={id} />
      <SvgEdge d="M118 154 L242 154" label="SUPPLIES" lx={180} ly={154} i={i + 1.5} marker={id} />
      {[customer, order, company, product].map((node) => (
        <SvgNode key={node.name} node={node} kind={kind} i={i + 0.3} />
      ))}
    </svg>
  )
}

function Structure() {
  return (
    <div className="sd sd-struct">
      <div className="sd-struct-row">
        <div className="sd-struct-text sd-step" style={at(0)}>
          <span className="sd-kicker">1 · Taxonomy</span>
          <b>Sorts things into a tree</b>
          <small>One relation: &ldquo;is a kind of&rdquo;. One agreed vocabulary.</small>
        </div>
        <Taxonomy i={0} />
      </div>
      <p className="sd-struct-link sd-step" style={at(2.2)}>
        <ArrowDown size={14} aria-hidden="true" /> Product categories come from the tree
      </p>
      <div className="sd-struct-row">
        <div className="sd-struct-text sd-step" style={at(2.6)}>
          <span className="sd-kicker">2 · Ontology</span>
          <b>Defines types and allowed relations</b>
          <small>A schema: no real records yet. What it leaves out is not allowed.</small>
        </div>
        <Square
          id="sd-arrow-ontology"
          kind="type"
          contains="CONTAINS"
          names={[
            ['Customer', 'type'],
            ['Order', 'type'],
            ['Company', 'type'],
            ['Product', 'type'],
          ]}
          i={2.6}
        />
      </div>
      <p className="sd-struct-link sd-step" style={at(4.6)}>
        <ArrowDown size={14} aria-hidden="true" /> Every record and every link must fit the ontology
      </p>
      <div className="sd-struct-row">
        <div className="sd-struct-text sd-step" style={at(5)}>
          <span className="sd-kicker">3 · Knowledge graph</span>
          <b>Real records, linked by the ontology</b>
          <small>Each node has a type; each edge is a relation the ontology allows.</small>
        </div>
        <Square
          id="sd-arrow-graph"
          kind="record"
          contains="CONTAINS {qty: 2}"
          names={[
            ['Priya N.', 'Customer'],
            ['Order 1042', 'Order · open'],
            ['Acme BV', 'Company'],
            ['Laptop X1', 'Product · Laptop'],
          ]}
          i={5}
        />
      </div>
    </div>
  )
}

/* ─── The ontology checks what the model writes ───────────────────────────── */

const TRIPLES = [
  { s: ['Priya N.', 'Customer'], r: 'BELONGS_TO', o: ['Acme BV', 'Company'], why: 'Customer → Company: allowed' },
  { s: ['Priya N.', 'Customer'], r: 'PLACES', o: ['Order 1042', 'Order'], why: 'Customer → Order: allowed' },
  { s: ['Order 1042', 'Order'], r: 'CONTAINS {qty: 2}', o: ['Laptop X1', 'Product'], why: 'Order → Product: allowed' },
  { s: ['Acme BV', 'Company'], r: 'PLACES', o: ['Order 1042', 'Order'], why: 'Rejected: PLACES must start at a Customer', bad: true },
]

function OntologyGuard() {
  return (
    <div className="sd sd-guard">
      <Card icon={Mail} title="Source: a support email" i={0}>
        <p className="sd-quote">&ldquo;Hi, this is Priya from Acme BV. Where is order 1042? We ordered two Laptop X1.&rdquo;</p>
      </Card>
      <Down i={0.8}>An LLM extractor proposes four facts</Down>
      <div className="sd-triples">
        {TRIPLES.map((triple, index) => (
          <div key={index} className={`sd-triple sd-step${triple.bad ? ' is-bad' : ''}`} style={at(1.4 + index * 0.8)}>
            <span className="sd-chip">
              {triple.s[0]}
              <small>{triple.s[1]}</small>
            </span>
            <span className="sd-rel">{triple.r}</span>
            <span className="sd-chip">
              {triple.o[0]}
              <small>{triple.o[1]}</small>
            </span>
            <span className="sd-verdict">
              {triple.bad ? <X size={15} aria-hidden="true" /> : <Check size={15} aria-hidden="true" />}
              {triple.why}
            </span>
          </div>
        ))}
      </div>
      <div className="sd-result sd-step" style={at(5)}>
        <span>
          <Database size={15} aria-hidden="true" /> 3 written to the graph, each with its source
        </span>
        <span className="is-bad">
          <X size={15} aria-hidden="true" /> 1 rejected, sent to review
        </span>
      </div>
    </div>
  )
}

/* ─── Hybrid retrieval ────────────────────────────────────────────────────── */

function Retrieval() {
  return (
    <div className="sd sd-retrieval">
      <Card icon={MessageCircleQuestion} title="Question" i={0}>
        <p className="sd-quote">&ldquo;Which open orders are at risk if Supplier X is late?&rdquo;</p>
      </Card>
      <Down i={0.5} />
      <div className="sd-two">
        <Card icon={Search} title="Vector search" note="Passages that read like the question" i={1}>
          <div className="sd-hits">
            <span>
              <code>0.83</code> Supplier X contract, §4: delivery terms
            </span>
            <span>
              <code>0.79</code> Email, 12 Nov: &ldquo;December deliveries may slip&rdquo;
            </span>
          </div>
        </Card>
        <Card icon={Network} title="Graph expansion" note="Entities found, then what links to them" i={1.6}>
          <div className="sd-hits">
            <span>
              Supplier X <code>SUPPLIES</code> Laptop X1
            </span>
            <span>
              Laptop X1 <code>← CONTAINS</code> Order 1042, Order 1051 (open)
            </span>
          </div>
        </Card>
      </div>
      <Down i={2.3} />
      <Card icon={ListFilter} title="Merge and rerank" note="One context, each fact tagged with its source" i={2.8}>
        <div className="sd-sources">
          <span>[1] Contract §4</span>
          <span>[2] Email 12 Nov</span>
          <span>[3] Order 1042</span>
          <span>[4] Order 1051</span>
        </div>
      </Card>
      <Down i={3.4} />
      <Card icon={Sparkles} title="Model" note="Answers only from the context. No source, no claim." i={3.9} />
      <Down i={4.4} />
      <Card icon={Quote} title="Answer with citations" i={4.9} tone="accent">
        <p className="sd-quote">
          Orders 1042 and 1051 contain Laptop X1, which Supplier X supplies <sup>[3][4]</sup>. The contract allows ten days for
          delivery <sup>[1]</sup>, and Supplier X has warned that December deliveries may slip <sup>[2]</sup>.
        </p>
      </Card>
    </div>
  )
}

/* ─── Routing ─────────────────────────────────────────────────────────────── */

const LANES = [
  { key: 'cache', name: 'Cache or rule', note: 'Known answer: no model call', cost: 'None', icon: Database },
  { key: 'small', name: 'Small model', note: 'Routine: classify, extract, summarise', cost: 'Low', icon: Cpu },
  { key: 'large', name: 'Large model', note: 'Hard: multi-step reasoning', cost: 'High', icon: Sparkles },
] as const

// The order requests arrive in; an illustrative mix, not a measurement.
const ARRIVALS = ['small', 'cache', 'small', 'large', 'small', 'cache', 'small', 'cache', 'small', 'large', 'small', 'cache'] as const

function Routing() {
  return (
    <div className="sd sd-routing">
      <div className="sd-inline">
        <Card icon={MessageSquare} title="Request" note="Any user message" i={0} />
        <span className="sd-step" style={at(0.4)}>
          <ArrowRight className="sd-inline-arrow" size={18} aria-hidden="true" />
        </span>
        <Card icon={Split} title="Intent classifier" note="A small, fast model or rules" i={0.8} />
      </div>
      <div className="sd-lanes">
        {LANES.map((lane) => (
          <div key={lane.key} className={`sd-lane sd-lane-${lane.key} sd-step`} style={at(1.4)}>
            <span className="sd-card-head">
              <lane.icon size={18} aria-hidden="true" />
              <b>{lane.name}</b>
            </span>
            <small>{lane.note}</small>
            <span className="sd-cost">Cost: {lane.cost}</span>
            <span className="sd-bin">
              {ARRIVALS.map((target, index) =>
                target === lane.key ? <i key={index} style={{ '--d': `${0.9 + index * 0.2}s` } as Vars} /> : null,
              )}
            </span>
          </div>
        ))}
      </div>
      <div className="sd-gateway sd-step" style={at(10)}>
        <ShieldCheck size={18} aria-hidden="true" />
        <b>Gateway</b>
        <small>Budgets per team · a log of every call and its cost · rate limits · fallback model</small>
      </div>
    </div>
  )
}

/* ─── Agent loop ──────────────────────────────────────────────────────────── */

const LOOP = [
  { name: 'Goal', note: 'A ticket or task', icon: Rocket },
  { name: 'Plan', note: 'Break it into steps', icon: ListFilter },
  { name: 'Act', note: 'Call a typed tool', icon: Bot },
  { name: 'Check', note: 'Did it match the plan?', icon: Check },
  { name: 'Done', note: 'Result and full trace', icon: ClipboardCheck },
]

const TRACE = [
  { kind: 'goal', text: 'Tell customers whose open orders depend on Supplier X', result: '' },
  { kind: 'plan', text: 'find orders · draft emails · send emails', result: '3 steps' },
  { kind: 'act', text: 'find_orders(supplier: "X", status: "open")', result: '→ 1042, 1051' },
  { kind: 'check', text: 'orders contain a product Supplier X supplies', result: 'pass' },
  { kind: 'act', text: 'draft_email(order: "1042")', result: '→ draft 88' },
  { kind: 'act', text: 'send_email(draft: 88)', result: 'waiting for approval', wait: true },
]

function AgentLoop() {
  return (
    <div className="sd sd-agent">
      <div className="sd-loop">
        {LOOP.map((node, index) => (
          <div key={node.name} className={`sd-loop-node sd-step${index === 4 ? ' is-accent' : ''}`} style={at(index * 0.6)}>
            <node.icon size={18} aria-hidden="true" />
            <b>{node.name}</b>
            <small>{node.note}</small>
          </div>
        ))}
        <div className="sd-loop-back sd-step" style={at(3)}>
          <span>Check fails: plan again, up to 3 attempts</span>
        </div>
      </div>
      <div className="sd-two">
        <Card
          icon={Hand}
          title="Human approval"
          note="Anything that cannot be undone waits for a person: payments, deletions, emails"
          i={3.6}
          tone="stop"
        />
        <Card icon={Repeat} title="Loop limit" note="After the last attempt the agent stops and reports what it tried" i={4} />
      </div>
      <div className="sd-trace">
        <span className="sd-kicker sd-step" style={at(4.6)}>
          Trace
        </span>
        {TRACE.map((line, index) => (
          <div key={index} className={`sd-trace-line sd-step${line.wait ? ' is-wait' : ''}`} style={at(5 + index * 0.55)}>
            <span>{line.kind}</span>
            <code>{line.text}</code>
            {line.result && <em>{line.result}</em>}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Evaluation gate ─────────────────────────────────────────────────────── */

const SCORES = [
  { name: 'Accuracy on golden set', change: '91% → 92%', delta: '+1 pt' },
  { name: 'Groundedness', change: '96% → 89%', delta: '−7 pts', bad: true },
  { name: 'Cost per answer', change: '$0.012 → $0.009', delta: '−25%' },
  { name: 'p95 latency', change: '2.1 s → 2.3 s', delta: 'within 0.3 s' },
]

function EvalGate() {
  return (
    <div className="sd sd-eval">
      <div className="sd-two">
        <Card icon={GitCommitHorizontal} title="Change" note="Prompt v14: a shorter system prompt" i={0} />
        <Card icon={ClipboardCheck} title="Eval suite" note="200 golden questions, compared with the last release" i={0.6} />
      </div>
      <div className="sd-score">
        <div className="sd-score-head sd-step" style={at(1.2)}>
          <span>Metric</span>
          <span>Last release → this change</span>
          <span />
        </div>
        {SCORES.map((row, index) => (
          <div key={row.name} className={`sd-score-row sd-step${row.bad ? ' is-bad' : ''}`} style={at(1.7 + index * 0.6)}>
            <span>{row.name}</span>
            <code>{row.change}</code>
            <em>
              {row.bad ? <X size={15} aria-hidden="true" /> : <Check size={15} aria-hidden="true" />}
              {row.delta}
            </em>
          </div>
        ))}
      </div>
      <div className="sd-gate">
        <span className="sd-gate-out is-off sd-step" style={at(4.4)}>
          <Rocket size={16} aria-hidden="true" /> Release
        </span>
        <span className="sd-gate-out is-stop sd-stamp" style={at(4.8)}>
          <OctagonX size={16} aria-hidden="true" /> Blocked: groundedness fell 7 points
        </span>
      </div>
    </div>
  )
}

export const SYSTEM_DESIGN_FIGURES = {
  'five-layers': FiveLayers,
  structure: Structure,
  'ontology-guard': OntologyGuard,
  retrieval: Retrieval,
  routing: Routing,
  'agent-loop': AgentLoop,
  'eval-gate': EvalGate,
}
