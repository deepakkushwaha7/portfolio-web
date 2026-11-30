import type { ReactNode } from 'react'
import {
  Activity,
  Blocks,
  Bot,
  Brain,
  Check,
  FileCode2,
  GitFork,
  Hammer,
  History,
  Layers,
  Library,
  MemoryStick,
  MessageSquare,
  Monitor,
  Network,
  Palette,
  Plug,
  Repeat,
  ShieldCheck,
  Split,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react'

import { Card, Down, at, type Vars } from '@/components/SystemDesignFigures'

/**
 * Figures for "Your multi-agent harness isn't the product". Same contract as
 * the other article figures: the markup is the finished state, and .sd-step
 * elements reveal in order of --i once the figure plays. Layout rules for the
 * hx-* classes are in globals.css ("Harness figures"). Example data is fictional.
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

function Verdicts({ items, bad, from }: { items: string[]; bad?: boolean; from: number }) {
  return (
    <ul className={`hx-verdicts${bad ? ' is-bad' : ''}`}>
      {items.map((item, index) => (
        <li key={item} className="sd-step" style={at(from + index * 0.45)}>
          {bad ? <X size={15} aria-hidden="true" /> : <Check size={15} aria-hidden="true" />}
          {item}
        </li>
      ))}
    </ul>
  )
}

/* ─── Anatomy: the seven subsystems ───────────────────────────────────────── */

const SUBSYSTEMS: { area: string; name: string; note: string; icon: LucideIcon; i: number }[] = [
  { area: 'llm', name: 'LLM integration', note: 'Speaks the provider API, builds the prompt, caches', icon: Plug, i: 2 },
  { area: 'tools', name: 'Tools and actions', note: 'What the agent can do: read, edit, run', icon: Wrench, i: 2.4 },
  { area: 'memory', name: 'Memory and context', note: 'Rations the window, compacts, remembers', icon: MemoryStick, i: 2.8 },
  { area: 'safety', name: 'Safety and permissions', note: 'What runs, what asks, what is forbidden', icon: ShieldCheck, i: 3.2 },
  { area: 'orch', name: 'Orchestration', note: 'Spawns and coordinates sub-agents', icon: GitFork, i: 3.6 },
  { area: 'ext', name: 'Extensibility', note: 'Hooks, skills, plugins, MCP', icon: Blocks, i: 4 },
]

function HarnessAnatomy() {
  return (
    <div className="sd hx-anatomy">
      <Card icon={Brain} title="Model" note="Supplies the intelligence. Not part of the harness." i={0} tone="accent" />
      <Down i={0.5}>Everything below is the harness</Down>
      <div className="hx-box sd-step" style={at(0.9)}>
        <span className="hx-box-label">Harness</span>
        <div className="hx-bar sd-step" style={at(4.5)}>
          <Monitor size={15} aria-hidden="true" />
          <b>Interface</b>
          <small>terminal · IDE · SDK · HTTP server</small>
        </div>
        <div className="hx-grid">
          <div className="sd-card is-accent hx-area-loop sd-step" style={at(1.3)}>
            <span className="sd-card-head">
              <Repeat size={18} aria-hidden="true" />
              <b>Agent loop</b>
            </span>
            <small>Call the model, run the tools it asks for, feed back the results, decide when to stop.</small>
            <code className="hx-loopcode">while not done: think → act → observe</code>
          </div>
          {SUBSYSTEMS.map((sub) => (
            <div key={sub.area} className={`sd-card hx-area-${sub.area} sd-step`} style={at(sub.i)}>
              <span className="sd-card-head">
                <sub.icon size={17} aria-hidden="true" />
                <b>{sub.name}</b>
              </span>
              <small>{sub.note}</small>
            </div>
          ))}
        </div>
        <div className="hx-bar sd-step" style={at(4.9)}>
          <History size={15} aria-hidden="true" />
          <b>Session</b>
          <small>transcripts · resume · fork</small>
        </div>
      </div>
    </div>
  )
}

/* ─── A harness on a harness ──────────────────────────────────────────────── */

function Block({ title, note, chips, tone, i, children }: { title: string; note?: string; chips?: string[]; tone?: 'accent' | 'stop'; i: number; children?: ReactNode }) {
  return (
    <div className={`hx-block sd-step${tone ? ` is-${tone}` : ''}`} style={at(i)}>
      <b>{title}</b>
      {note && <small>{note}</small>}
      {chips && <Chips items={chips} />}
      {children}
    </div>
  )
}

function HarnessStack() {
  return (
    <div className="sd hx-stack">
      <div className="sd-two">
        <div className="hx-col">
          <span className="sd-kicker sd-step" style={at(0)}>
            A harness on a harness
          </span>
          <Block title="My harness" note="My loop decides which agent runs next and when work is done" chips={['loop', 'permissions', 'memory', 'retries']} i={0.4} tone="stop">
            <Block title="Claude Code, driven through its SDK" note="Already a full harness" chips={['loop', 'permissions', 'memory', 'sub-agents']} i={1} />
          </Block>
          <Verdicts
            bad
            from={1.8}
            items={[
              'Two loops, two ideas of "done"',
              'Two permission systems, neither sees the other',
              'Two memories of the same work, drifting apart',
              'Traces split across both: nobody sees the whole run',
            ]}
          />
        </div>
        <div className="hx-col">
          <span className="sd-kicker sd-step" style={at(3.8)}>
            One harness, made visible
          </span>
          <Block title="Claude Code / Agent SDK" note="The only loop" chips={['loop', 'permissions', 'memory', 'sub-agents']} i={4.2} tone="accent" />
          <Block title="My configuration" note="Inside the harness, not around it" chips={['context files', 'hooks', 'skills', 'agent definitions']} i={4.7} />
          <Block title="Phoenix, running locally" note="Every agent, tool call and hand-off in one trace view" i={5.2}>
            <span className="hx-trace-mini" aria-hidden="true">
              {[62, 34, 80, 22, 48].map((w, index) => (
                <i key={index} style={{ '--w': `${w}%`, '--o': `${index * 9}%` } as Vars} />
              ))}
            </span>
          </Block>
          <Verdicts from={5.8} items={['One stop condition', 'One permission system', 'The whole run in one view']} />
        </div>
      </div>
    </div>
  )
}

/* ─── Same request, two products ──────────────────────────────────────────── */

const BUTTONS = [
  { agent: 'Builder agent, Monday', bg: '#3ddc84', ink: '#04210f', radius: '6px', pad: '7px 14px', spec: 'bg #3ddc84 · radius 6px · padding 7/14' },
  { agent: 'Builder agent, Thursday', bg: '#2bb8d6', ink: '#03222a', radius: '999px', pad: '11px 22px', spec: 'bg #2bb8d6 · radius 999px · padding 11/22' },
]

function Screen({ agent, children, spec, i }: { agent: string; children: ReactNode; spec: string; i: number }) {
  return (
    <div className="hx-screen sd-step" style={at(i)}>
      <span className="sd-kicker">{agent}</span>
      <div className="hx-form" aria-hidden="true">
        <span className="hx-field" />
        <span className="hx-field is-short" />
        {children}
      </div>
      <code>{spec}</code>
    </div>
  )
}

function TwoButtons() {
  return (
    <div className="sd hx-buttons">
      <Card icon={MessageSquare} title="The same request, twice" i={0}>
        <p className="sd-quote">&ldquo;Add a Save button to the profile form.&rdquo;</p>
      </Card>
      <Down i={0.5}>No design system</Down>
      <div className="sd-two">
        {BUTTONS.map((button, index) => (
          <Screen key={button.agent} agent={button.agent} spec={button.spec} i={1 + index * 0.6}>
            <span className="hx-btn" style={{ background: button.bg, color: button.ink, borderRadius: button.radius, padding: button.pad }}>
              Save
            </span>
          </Screen>
        ))}
      </div>
      <Down i={2.6}>With tokens and one Button component</Down>
      <div className="sd-two">
        {BUTTONS.map((button, index) => (
          <Screen key={button.agent} agent={button.agent} spec={'<Button variant="primary">'} i={3.1 + index * 0.4}>
            <span className="hx-btn is-token">Save</span>
          </Screen>
        ))}
      </div>
    </div>
  )
}

/* ─── A rule in the prompt vs a rule in code ──────────────────────────────── */

function PromptVsCode() {
  return (
    <div className="sd hx-rules">
      <div className="sd-two">
        <Card icon={FileCode2} title="Rule in the prompt" note="A line in the context file the agent reads" i={0} tone="stop">
          <code className="hx-rule">Never modify files in evals/.</code>
          <div className="sd-trace">
            <div className="sd-trace-line sd-step" style={at(0.8)}>
              <span>act</span>
              <code>edit(evals/apply.test.ts)</code>
            </div>
            <div className="sd-trace-line is-wait sd-step" style={at(1.4)}>
              <span>result</span>
              <code>file changed</code>
              <em>allowed</em>
            </div>
            <div className="sd-trace-line is-wait sd-step" style={at(2)}>
              <span>why</span>
              <code>the rule was a sentence; nothing checked it</code>
            </div>
          </div>
        </Card>
        <Card icon={ShieldCheck} title="Rule in code" note="A PreToolUse hook the agent cannot edit" i={2.6} tone="accent">
          <code className="hx-rule">protect-paths: evals/, CLAUDE.md, .claude/</code>
          <div className="sd-trace">
            <div className="sd-trace-line sd-step" style={at(3.4)}>
              <span>act</span>
              <code>edit(evals/apply.test.ts)</code>
            </div>
            <div className="sd-trace-line sd-step" style={at(4)}>
              <span>hook</span>
              <code>exit 2: path is protected</code>
              <em>blocked</em>
            </div>
            <div className="sd-trace-line sd-step" style={at(4.6)}>
              <span>agent</span>
              <code>proposes the change in its summary instead</code>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

/* ─── The four foundations ────────────────────────────────────────────────── */

const FOUNDATIONS: { name: string; note: string; fixes: string; icon: LucideIcon }[] = [
  { name: 'Design system', note: 'Tokens and components: one source of truth for the UI', fixes: 'Fixes: same request, two products', icon: Palette },
  { name: 'Ontology', note: 'A small set of defined concepts, one name each', fixes: 'Fixes: no shared meaning', icon: Library },
  { name: 'Knowledge graph', note: 'Those concepts as connected facts agents can query', fixes: 'Fixes: shared meaning, and gives the reviewer ground truth', icon: Network },
  { name: 'Evals and enforced limits', note: 'A suite that gates releases; permissions and budgets in code', fixes: 'Fixes: blind review, prompt-only rules, runaway loops', icon: ShieldCheck },
]

function Foundations() {
  return (
    <div className="sd hx-foundations">
      <Card icon={Bot} title="The harness and its agents" note="Loop, tools, context, permissions. Plumbing: you probably already have it." i={0} />
      <Down i={0.5}>Reads from</Down>
      {FOUNDATIONS.map((layer, index) => (
        <div key={layer.name} className="sd-layer sd-step" style={at(1 + index * 0.8)}>
          <span className="sd-num">{index + 1}</span>
          <layer.icon size={18} aria-hidden="true" />
          <b>{layer.name}</b>
          <small>
            {layer.note}
            <em className="hx-fix">{layer.fixes}</em>
          </small>
        </div>
      ))}
      <Down i={4.4} />
      <Card icon={Layers} title="The product" note="Consistent UI, one vocabulary, checked facts, bounded cost" i={4.8} tone="accent" />
    </div>
  )
}

/* ─── Do you need to build a harness? ─────────────────────────────────────── */

function Answer({ label, i, children }: { label: string; i: number; children: ReactNode }) {
  return (
    <div className="hx-col">
      <span className="sd-kicker sd-step" style={at(i)}>
        {label}
      </span>
      {children}
    </div>
  )
}

function HarnessDecision() {
  return (
    <div className="sd hx-decision">
      <Card icon={Split} title="Are you building on a coding agent or its SDK?" note="Claude Code, the Claude Agent SDK, or another agent that already runs a loop" i={0} />
      <div className="sd-two">
        <Answer label="Yes" i={0.6}>
          <Card icon={Wrench} title="Configure it. Do not wrap it." note="Context files, hooks, skills and agent definitions. No second loop." i={1} tone="accent" />
        </Answer>
        <Answer label="No" i={1.6}>
          <Card icon={Split} title="Is the agent itself what your users run?" i={2} />
          <div className="sd-two hx-nested">
            <Answer label="Yes" i={2.5}>
              <Card icon={Hammer} title="Build a harness" note="Start with a 100-line loop. Add a subsystem only for a failure you observed." i={2.9} />
            </Answer>
            <Answer label="No" i={3.3}>
              <Card icon={Bot} title="Use an agent SDK" note="It is the framework layer now" i={3.7} />
            </Answer>
          </div>
        </Answer>
      </div>
      <Down i={4.3}>Either way, next</Down>
      <Card icon={Activity} title="Traces first, then the foundations" note="See every run. Then ontology, design system, evals and enforced limits." i={4.8} tone="accent" />
    </div>
  )
}

export const HARNESS_FIGURES = {
  'harness-anatomy': HarnessAnatomy,
  'harness-stack': HarnessStack,
  'two-buttons': TwoButtons,
  'prompt-vs-code': PromptVsCode,
  foundations: Foundations,
  'harness-decision': HarnessDecision,
}

