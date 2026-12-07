import type { CSSProperties } from 'react'

import { AGENT_FIGURES } from '@/components/AgentFigures'
import { AnimateOnView } from '@/components/AnimateOnView'
import { HARNESS_FIGURES } from '@/components/HarnessFigures'
import { SYSTEM_DESIGN_FIGURES } from '@/components/SystemDesignFigures'
import { FIGURES, type FigureName } from '@/content/figures'

/**
 * Article illustrations, drawn in HTML/CSS/SVG with the site's tokens: no image
 * files, no animation library. Each one renders its finished state on the
 * server; the animation (globals.css, "Article figures") only runs once armed.
 */

type Vars = CSSProperties & Record<`--${string}`, string | number>

/* ─── What got cheap ──────────────────────────────────────────────────────── */

const SEGMENTS = [
  { key: 'build', name: 'Build' },
  { key: 'validation', name: 'Validation' },
  { key: 'distribution', name: 'Distribution' },
  { key: 'scale', name: 'Scale' },
] as const

function CostShift() {
  return (
    <div className="fig-cost">
      {(
        [
          ['before', 'Before AI agents'],
          ['now', 'With AI agents'],
        ] as const
      ).map(([row, label]) => (
        <div key={row} className={`fig-cost-row fig-cost-${row}`}>
          <span className="fig-label">{label}</span>
          <div className="fig-cost-bar">
            {SEGMENTS.map((segment) => (
              <span key={segment.key} className={`fig-seg fig-seg-${segment.key}`} />
            ))}
          </div>
        </div>
      ))}
      <ul className="fig-legend">
        {SEGMENTS.map((segment) => (
          <li key={segment.key}>
            <i className={`fig-seg-${segment.key}`} />
            {segment.name}
            <em>{segment.key === 'build' ? 'got cheap' : 'same as before'}</em>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ─── The road after the build ────────────────────────────────────────────── */

const STATIONS = [
  { name: 'Build', note: 'A weekend with an AI agent', tag: 'Got cheap', cheap: true },
  { name: 'Validation', note: 'Real users doing real work with it', tag: 'Same cost' },
  { name: 'Distribution', note: 'Someone has to know it exists', tag: 'Same cost' },
  { name: 'Scale', note: 'It has to hold under real load', tag: 'Same cost' },
  { name: 'Product', note: 'What is left at the end of the road', tag: '' },
]

function Road() {
  return (
    <div className="fig-road">
      <span className="fig-road-track" aria-hidden="true">
        <span className="fig-road-fill" />
      </span>
      <ol>
        {STATIONS.map((station, index) => (
          <li
            key={station.name}
            className={station.cheap ? 'is-cheap' : index === STATIONS.length - 1 ? 'is-end' : undefined}
            style={{ '--i': index } as Vars}
          >
            <span className="fig-road-node" />
            <strong>{station.name}</strong>
            <span>{station.note}</span>
            {station.tag && <em>{station.tag}</em>}
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ─── 5 of 95 ─────────────────────────────────────────────────────────────── */

// Spread across rows and columns so the five read as scattered survivors.
const SURVIVORS = new Set([15, 22, 48, 74, 82])

function FiveOf95() {
  return (
    <div className="fig-five">
      <p className="fig-count">
        <span className="fig-count-from">
          <b>95</b> teams building
        </span>
        <span className="fig-count-to">
          <b>5</b> still here in three years
        </span>
      </p>
      <div className="fig-dots">
        {Array.from({ length: 95 }, (_, index) => (
          <span
            key={index}
            className={SURVIVORS.has(index) ? 'is-five' : undefined}
            // Deterministic scatter, so the server and client render the same delays.
            style={{ '--d': `${(((index * 37) % 95) / 95) * 2.2}s` } as Vars}
          />
        ))}
      </div>
    </div>
  )
}

/* ─── The build no longer filters ─────────────────────────────────────────── */

type Fate = 'build' | 'product' | 'survive'
const IDEAS = Array.from({ length: 12 }, (_, index) => 30 + index * 20)

function FunnelPanel({ title, gap, fate }: { title: string; gap: [number, number]; fate: (index: number) => Fate }) {
  return (
    <div className="fig-funnel-panel">
      <span className="fig-label">{title}</span>
      <svg viewBox="0 0 280 300" aria-hidden="true">
        <rect x="0" y="122" width="280" height="104" className="fig-funnel-road" />
        <text x="140" y="178" textAnchor="middle" className="fig-funnel-roadlabel">
          VALIDATION · DISTRIBUTION · SCALE
        </text>
        <text x="6" y="10" className="fig-funnel-gatelabel">
          IDEAS
        </text>
        {IDEAS.map((x) => (
          <circle key={x} cx={x} cy="20" r="5" className="fig-idea-origin" />
        ))}
        <text x="6" y="134" className="fig-funnel-gatelabel">
          BUILD
        </text>
        <rect x="4" y="104" width={gap[0] - 4} height="8" rx="2" className="fig-funnel-wall" />
        <rect x={gap[1]} y="104" width={276 - gap[1]} height="8" rx="2" className="fig-funnel-wall" />
        <text x="6" y="262" className="fig-funnel-gatelabel">
          PRODUCT
        </text>
        <rect x="4" y="238" width="129" height="8" rx="2" className="fig-funnel-wall" />
        <rect x="147" y="238" width="129" height="8" rx="2" className="fig-funnel-wall" />
        {IDEAS.map((x, index) => (
          <circle
            key={x}
            r="5"
            className={`fig-idea fig-idea-${fate(index)}`}
            style={{ '--x0': `${x}px`, '--d': `${index * 0.07}s` } as Vars}
          />
        ))}
      </svg>
    </div>
  )
}

function Funnel() {
  return (
    <div className="fig-funnel">
      <FunnelPanel
        title="Before"
        gap={[120, 160]}
        fate={(index) => (index === 6 ? 'survive' : index === 5 ? 'product' : 'build')}
      />
      <FunnelPanel title="Now" gap={[18, 262]} fate={(index) => (index === 6 ? 'survive' : 'product')} />
    </div>
  )
}

/* ─── The years after the demo ────────────────────────────────────────────── */

const TICKS = Array.from({ length: 15 }, (_, index) => (['feedback', 'fix', 'release'] as const)[index % 3])

function Years() {
  return (
    <div className="fig-years">
      <div className="fig-years-bar">
        <span className="fig-years-v1">v1</span>
        <span className="fig-years-long">
          <span className="fig-years-fill" />
          {TICKS.map((kind, index) => (
            <i
              key={index}
              className={`fig-tick fig-tick-${kind}`}
              style={{ '--x': `${((index + 0.5) / TICKS.length) * 100}%`, '--d': `${0.4 + index * 0.18}s` } as Vars}
            />
          ))}
        </span>
      </div>
      <div className="fig-years-scale">
        <span>Demo works</span>
        <span>Year 1</span>
        <span>Year 2</span>
        <span>Year 3</span>
      </div>
      <ul className="fig-legend">
        <li>
          <i className="fig-tick-feedback" />
          Feedback
        </li>
        <li>
          <i className="fig-tick-fix" />
          Fixes
        </li>
        <li>
          <i className="fig-tick-release" />
          Releases
        </li>
      </ul>
    </div>
  )
}

const COMPONENTS: Record<FigureName, () => React.JSX.Element> = {
  'cost-shift': CostShift,
  road: Road,
  'five-of-95': FiveOf95,
  funnel: Funnel,
  years: Years,
  ...SYSTEM_DESIGN_FIGURES,
  ...HARNESS_FIGURES,
  ...AGENT_FIGURES,
}

export function ArticleFigure({ name }: { name: FigureName }) {
  const Figure = COMPONENTS[name]
  return (
    <AnimateOnView label={FIGURES[name].label} caption={FIGURES[name].caption}>
      <Figure />
    </AnimateOnView>
  )
}
