import type { ReactNode } from 'react'
import {
  Archive,
  Boxes,
  Brain,
  Coins,
  Cpu,
  Database,
  Eye,
  FileCode2,
  Activity,
  Filter,
  Gauge,
  GitBranch,
  KeyRound,
  Library,
  Monitor,
  RefreshCw,
  Route,
  MessageSquare,
  MessagesSquare,
  Network,
  Package,
  PenLine,
  Repeat,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react'

import { Card, Down, at, type Vars } from '@/components/SystemDesignFigures'

/**
 * Figures for "How AI agents are actually built". Same contract as the other
 * article figures: the markup is the finished state, and .sd-step elements
 * reveal in order of --i once the figure plays. Layout rules for the ax-*
 * classes are in globals.css ("Agent architecture figures"). Example data is
 * fictional.
 */

function Chips({ items }: { items: string[] }) {
  return (
    <span className="sd-sources">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </span>
  )
}

function Mini({ icon: Icon, title, note, i, tone }: { icon: LucideIcon; title: string; note: string; i: number; tone?: 'accent' }) {
  return (
    <div className={`sd-loop-node sd-step${tone ? ` is-${tone}` : ''}`} style={at(i)}>
      <Icon size={17} aria-hidden="true" />
      <b>{title}</b>
      <small>{note}</small>
    </div>
  )
}

/* ─── The map ─────────────────────────────────────────────────────────────── */

const HARNESS_PARTS: { icon: LucideIcon; title: string; note: string }[] = [
  { icon: GitBranch, title: 'Control flow', note: 'Loop, caps, pauses' },
  { icon: Database, title: 'State and memory', note: 'Load, checkpoint, learn' },
  { icon: Package, title: 'Context assembler', note: 'Prompt within budget' },
  { icon: Brain, title: 'Reasoning engine', note: 'Answer or tool call' },
  { icon: Wrench, title: 'Tool executor', note: 'Gated, no model inside' },
]

function AgentBlueprint() {
  return (
    <div className="sd ax-blueprint">
      <Card icon={MessageSquare} title="Request" note="Session and verified user, from your app" i={0}>
        <Chips items={['session_id', 'user_id', 'message']} />
      </Card>
      <Down i={0.5} />
      <div className="hx-box sd-step" style={at(0.8)}>
        <span className="hx-box-label">Harness</span>
        <div className="sd-loop ax-flow">
          {HARNESS_PARTS.map((part, index) => (
            <Mini key={part.title} {...part} i={1.2 + index * 0.4} tone={index === 3 ? 'accent' : undefined} />
          ))}
        </div>
        <div className="hx-bar sd-step" style={at(3.4)}>
          <Repeat size={15} aria-hidden="true" />
          <b>Loop</b>
          <small>observe → assemble → reason → act → update, until an answer or a limit</small>
        </div>
      </div>
      <Down i={3.9}>Reads and writes</Down>
      <div className="ax-three">
        <Card icon={Archive} title="Memory and knowledge" note="Four tiers, each with its own lifetime" i={4.3}>
          <Chips items={['hot state', 'checkpoints', 'knowledge + graph', 'learned memory']} />
        </Card>
        <Card icon={Library} title="Ontology" note="Types, relationships, states, tool scopes" i={4.7} tone="accent">
          <Chips items={['User', 'Order', 'Refund']} />
        </Card>
        <Card icon={Boxes} title="Tools and systems" note="Your services, behind deterministic code" i={5.1}>
          <Chips items={['orders', 'payments', 'CRM', 'SQL views']} />
        </Card>
      </div>
    </div>
  )
}

/* ─── Four memory tiers ───────────────────────────────────────────────────── */

const TIERS: { icon: LucideIcon; name: string; note: string; where: string }[] = [
  {
    icon: Zap,
    name: 'Hot working state',
    note: 'Step, intent, entity IDs, working facts, short summary',
    where: 'Process memory + one Postgres row · expires with the session',
  },
  {
    icon: Archive,
    name: 'Checkpoints and traces',
    note: 'One row per step; large payloads stored as a link',
    where: 'Postgres + object storage · traces kept 14–30 days',
  },
  {
    icon: Network,
    name: 'Knowledge and graph',
    note: 'Policies as embeddings; entities and links as a graph',
    where: 'pgvector + graph tables · written by pipelines, not chat',
  },
  {
    icon: UserRound,
    name: 'Learned memory',
    note: 'Distilled facts per user, one row per fact key',
    where: 'Postgres upsert · written after the turn, in the background',
  },
]

function MemoryTiers() {
  return (
    <div className="sd ax-tiers">
      {TIERS.map((tier, index) => (
        <div key={tier.name} className="sd-layer sd-step" style={at(index * 0.7)}>
          <span className="sd-num">{index + 1}</span>
          <tier.icon size={18} aria-hidden="true" />
          <b>{tier.name}</b>
          <small>
            {tier.note}
            <em className="hx-fix">{tier.where}</em>
          </small>
        </div>
      ))}
      <div className="sd-two">
        <Card icon={Wrench} title="Mutable status" note="Refund status, order state, ticket state: ask a live tool, every time" i={3.2} tone="accent" />
        <Card icon={UserRound} title="Stable signal" note="Preferences and past cases: read from learned memory" i={3.6} />
      </div>
    </div>
  )
}

/* ─── The ontology feeds four places ──────────────────────────────────────── */

const STATES = ['requested', 'approved', 'processing_at_bank', 'settled']

function OntologyHub() {
  return (
    <div className="sd ax-onto">
      <Card icon={Library} title="Ontology: refunds.yaml" note="One versioned file. Types, relationships, states, tool scopes." i={0} tone="accent">
        <Chips items={['User', 'Order', 'Refund', 'PaymentMethod']} />
        <span className="ax-states sd-step" style={at(0.6)}>
          {STATES.map((state, index) => (
            <span key={state}>
              {index > 0 && <i aria-hidden="true">→</i>}
              <code>{state}</code>
            </span>
          ))}
        </span>
      </Card>
      <Down i={1.2}>Feeds</Down>
      <div className="ax-four">
        <Card icon={Network} title="Knowledge graph" note="Its schema. A fact that breaks it is rejected." i={1.6}>
          <code className="hx-rule">Company PLACED Order ✕</code>
        </Card>
        <Card icon={Package} title="Context assembler" note="Resolves words to entities." i={2}>
          <code className="hx-rule">&ldquo;my refund&rdquo; → RFD-5512</code>
        </Card>
        <Card icon={FileCode2} title="Tool contracts" note="Enums, ID formats and read or write flags, built from it." i={2.4}>
          <code className="hx-rule">issue_refund writes Refund</code>
        </Card>
        <Card icon={ShieldCheck} title="Business rules" note="Only listed transitions are allowed." i={2.8}>
          <code className="hx-rule">settled → approved ✕</code>
        </Card>
      </div>
    </div>
  )
}

/* ─── A tool call through the gates ───────────────────────────────────────── */

const GATES: { step: string; text: string; result: string; wait?: boolean }[] = [
  { step: 'identity', text: 'user_id from the verified session: usr_42', result: 'usr_77 ignored', wait: true },
  { step: 'schema', text: 'order_id matches ORD-\\d{4}', result: 'pass' },
  { step: 'policy', text: 'read tool · scope: own orders · rate limit ok', result: 'pass' },
  { step: 'idempotency', text: 'only for writes, e.g. key refund:ORD-8841', result: 'n/a' },
  { step: 'execute', text: 'SELECT … FROM refund_view WHERE user_id = usr_42', result: '1 row' },
]

function ToolGate() {
  return (
    <div className="sd ax-gate">
      <Card icon={Brain} title="The model asks for a tool" note="Its arguments are a request, not a fact" i={0}>
        <code className="hx-rule">{'get_refund_details({ order_id: "ORD-8841", user_id: "usr_77" })'}</code>
      </Card>
      <Down i={0.6}>Deterministic code from here. No model.</Down>
      <div className="sd-trace">
        {GATES.map((gate, index) => (
          <div key={gate.step} className={`sd-trace-line ax-gate-line sd-step${gate.wait ? ' is-wait' : ''}`} style={at(1 + index * 0.55)}>
            <span>{gate.step}</span>
            <code>{gate.text}</code>
            <em>{gate.result}</em>
          </div>
        ))}
      </div>
      <Down i={3.9}>Back to the model, small and structured</Down>
      <Card icon={ShieldCheck} title="Result" i={4.3} tone="accent">
        <code className="hx-rule">{'{ status: "processing_at_bank", amount_inr: 2499, expected_by: "2026-12-11" }'}</code>
      </Card>
    </div>
  )
}

/* ─── The loop ────────────────────────────────────────────────────────────── */

const LOOP: { icon: LucideIcon; title: string; note: string }[] = [
  { icon: Eye, title: 'Observe', note: 'Load state and memory' },
  { icon: Package, title: 'Assemble', note: 'Prompt within budget' },
  { icon: Brain, title: 'Reason', note: 'Answer or tool call' },
  { icon: Wrench, title: 'Act', note: 'Tool through the gates' },
  { icon: Database, title: 'Update', note: 'Result in, checkpoint out' },
]

const EXITS = ['Final answer', 'Step limit', 'Token or spend budget', 'Approval needed', 'Unrecoverable error']

function HarnessLoop() {
  return (
    <div className="sd ax-loop">
      <div className="sd-loop">
        {LOOP.map((node, index) => (
          <Mini key={node.title} {...node} i={index * 0.6} tone={index === 2 ? 'accent' : undefined} />
        ))}
        <div className="sd-loop-back ax-loop-back sd-step" style={at(3)}>
          <span>Decide: no exit yet, go again</span>
        </div>
      </div>
      <Card icon={GitBranch} title="Decide: stop when any of these is true" note="Limits are set by the caller, never by the model" i={3.6} tone="accent">
        <span className="ax-exits">
          {EXITS.map((exit, index) => (
            <span key={exit} className="sd-step" style={at(4 + index * 0.3)}>
              {exit}
            </span>
          ))}
        </span>
      </Card>
    </div>
  )
}

/* ─── The refund, one iteration at a time ─────────────────────────────────── */

const REFUND: { step: string; text: string; result?: string; wait?: boolean; gap?: boolean }[] = [
  { step: 'observe', text: 'sess_901 · usr_42 · learned memory: none for refunds' },
  { step: 'reason', text: 'get_order({ order_id: "ORD-8841" })', result: 'tool call' },
  { step: 'act', text: 'delivered · 3 days ago · ₹2,499', result: 'checkpoint 1' },
  { step: 'reason', text: 'check_refund_eligibility({ order_id, reason: "damaged" })', result: 'tool call', gap: true },
  { step: 'act', text: 'rule in code: ≤ 7 days and < ₹5,000 → auto-approve', result: 'eligible' },
  { step: 'reason', text: 'issue_refund({ order_id: "ORD-8841" })', result: 'tool call', gap: true },
  { step: 'act', text: 'idempotency key refund:ORD-8841 → RFD-5512 approved', result: 'checkpoint 3' },
  { step: 'reason', text: 'final answer: refund approved, 3–5 working days to UPI', result: 'answer', gap: true },
  { step: 'after', text: 'learned memory: preferred_refund_channel = UPI', result: 'queued' },
]

function RefundTrace() {
  return (
    <div className="sd ax-refund">
      <Card icon={MessageSquare} title="“Refund my order ORD-8841, it arrived damaged.”" note="usr_42 · session sess_901" i={0} />
      <div className="sd-trace">
        {REFUND.map((line, index) => (
          <div
            key={index}
            className={`sd-trace-line sd-step${line.wait ? ' is-wait' : ''}${line.gap ? ' ax-gap' : ''}`}
            style={at(0.6 + index * 0.5)}
          >
            <span>{line.step}</span>
            <code>{line.text}</code>
            {line.result && <em>{line.result}</em>}
          </div>
        ))}
      </div>
      <div className="sd-two">
        <Card icon={Brain} title="The model decided" note="Look up the order, check eligibility, issue the refund, say so" i={5.4} />
        <Card icon={ShieldCheck} title="Code enforced" note="Who is asking, the 7-day window, the ₹5,000 limit, no double refund" i={5.8} tone="accent" />
      </div>
    </div>
  )
}

/* ─── Harness shapes ──────────────────────────────────────────────────────── */

function Shape({ icon, title, flow, fits, i }: { icon: LucideIcon; title: string; flow: ReactNode; fits: string; i: number }) {
  return (
    <Card icon={icon} title={title} i={i}>
      <code className="hx-rule">{flow}</code>
      <small>
        Fits: {fits}
      </small>
    </Card>
  )
}

function HarnessShapes() {
  return (
    <div className="sd ax-shapes">
      <div className="ax-three">
        <Shape icon={Workflow} title="State machine" flow="retrieve → reason ⇄ tool → respond" fits="strict paths, retries, approval pauses" i={0} />
        <Shape icon={Users} title="Roles and tasks" flow="researcher → writer → reviewer" fits="internal pipelines with clear roles" i={0.5} />
        <Shape icon={MessagesSquare} title="Conversation" flow="agents talk; a selector picks the next speaker" fits="code-and-debug loops, exploration" i={1} />
      </div>
      <div className="sd-two">
        <Shape icon={Cpu} title="Agent SDK" flow="the provider's loop + your tools, hooks, permissions" fits="a proven loop you configure" i={1.5} />
        <Shape icon={PenLine} title="Custom" flow="your loop + Postgres checkpoints + your gates" fits="when the loop is the product" i={2} />
      </div>
    </div>
  )
}

/* ─── The per-request bill ────────────────────────────────────────────────── */

const LEVERS: { icon: LucideIcon; name: string; note: string; share: number }[] = [
  { icon: Filter, name: 'Rules and cache', note: 'Known questions answered with no model call', share: 100 },
  { icon: Workflow, name: 'Workflow', note: 'Known paths run as code; a model only where judgement is needed', share: 64 },
  { icon: Sparkles, name: 'Small model', note: 'Classify, extract, format', share: 40 },
  { icon: Brain, name: 'Frontier model', note: 'Planning and unusual cases', share: 16 },
]

function CostCascade() {
  return (
    <div className="sd ax-cost">
      <span className="sd-kicker sd-step" style={at(0)}>
        Requests reaching each step
      </span>
      {LEVERS.map((lever, index) => (
        <div key={lever.name} className="ax-lever sd-step" style={at(0.4 + index * 0.6)}>
          <span className="ax-lever-head">
            <lever.icon size={17} aria-hidden="true" />
            <b>{lever.name}</b>
            <small>{lever.note}</small>
          </span>
          <span className="ax-share" aria-hidden="true">
            <i style={{ '--w': `${lever.share}%` } as Vars} />
          </span>
        </div>
      ))}
      <div className="sd-two">
        <Card icon={Gauge} title="Caps on every run" note="Steps, tokens per run, spend per tenant" i={3.2} tone="accent" />
        <Card icon={Coins} title="Small, stable prompts" note="IDs not documents; fixed parts first, so they cache" i={3.6} />
      </div>
    </div>
  )
}

/* ─── The production stack around the agent ───────────────────────────────── */

const STACK: { id: string; name: string; note: string; tools: string[]; icon: LucideIcon; later?: boolean; core?: boolean }[] = [
  { id: '01', name: 'Client', note: 'Web, mobile, API', tools: ['Next.js', 'React'], icon: Monitor },
  { id: '02', name: 'API gateway and identity', note: 'Auth, rate limits, quotas', tools: ['Kong', 'Keycloak'], icon: KeyRound },
  { id: '03', name: 'Agent orchestration', note: 'The harness: state, loop, approvals', tools: ['LangGraph', 'Temporal'], icon: Workflow, core: true },
  { id: '04A', name: 'Model gateway', note: 'Routing, fallback, budgets', tools: ['LiteLLM', 'Envoy'], icon: Route, core: true },
  { id: '04B', name: 'Context and data', note: 'Hybrid RAG, SQL, memory', tools: ['PostgreSQL', 'Qdrant'], icon: Database, core: true },
  { id: '05', name: 'Model inference', note: 'Self-hosted models on GPUs', tools: ['vLLM', 'Kubernetes'], icon: Cpu, later: true },
  { id: '06', name: 'Tools and execution', note: 'MCP, APIs, browser, sandboxes', tools: ['FastMCP', 'Playwright'], icon: Wrench, core: true },
  { id: '07', name: 'Security and guardrails', note: 'Policy checks, injection defence', tools: ['NeMo Guardrails', 'OPA'], icon: ShieldCheck },
  { id: '08', name: 'Quality and observability', note: 'Traces, metrics, evals', tools: ['Langfuse', 'OpenTelemetry'], icon: Activity },
  { id: '09', name: 'Continuous improvement', note: 'Failures to datasets to CI/CD', tools: ['MLflow', 'Argo CD'], icon: RefreshCw, later: true },
]

function AgentStack() {
  return (
    <div className="sd ax-stack">
      <div className="ax-stack-head sd-step" style={at(0)}>
        <span className="sd-kicker">Stage</span>
        <span className="sd-kicker">Open-source options</span>
      </div>
      {STACK.map((layer, n) => (
        <div key={layer.id} className={`ax-row${layer.core ? ' is-core' : ''}`} style={{ '--n': n } as Vars}>
          <span className="ax-slab-wrap" aria-hidden="true">
            <span className="ax-slab">
              <layer.icon size={22} />
            </span>
          </span>
          <span className="ax-lead" aria-hidden="true" />
          <span className="ax-row-text sd-step" style={at(2.4 + n * 0.22)}>
            <b>
              <span className="ax-id">{layer.id}</span> {layer.name}
            </b>
            <small>{layer.note}</small>
            <em className={`ax-when${layer.later ? ' is-later' : ''}`}>{layer.later ? 'add when measured' : 'day one'}</em>
          </span>
          <span className="ax-tools sd-step" style={at(2.6 + n * 0.22)}>
            {layer.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </span>
        </div>
      ))}
    </div>
  )
}

export const AGENT_FIGURES = {
  'agent-stack': AgentStack,
  'agent-blueprint': AgentBlueprint,
  'memory-tiers': MemoryTiers,
  'ontology-hub': OntologyHub,
  'tool-gate': ToolGate,
  'harness-loop': HarnessLoop,
  'refund-trace': RefundTrace,
  'harness-shapes': HarnessShapes,
  'cost-cascade': CostCascade,
}
