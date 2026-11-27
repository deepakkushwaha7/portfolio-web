'use client'

import { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Box, Check, Link2, Minus, Plus, RotateCcw, Route, Search, X } from 'lucide-react'

import { AI_LEARNING_TREE, type TreeKind, type TreeNode } from '@/content/ai-learning-tree.data'
import type { TreeSceneHandle } from '@/lib/ai-tree-scene'
import {
  BY_ID,
  FLAT,
  FRUIT_KINDS,
  FRUITS,
  KIND_LABELS,
  LINK_KEYS,
  LINK_LABELS,
  MAIN_BRANCHES,
  STATE_LABELS,
  fruitsUnder,
  iconId,
  isOwnLink,
  roleLabel,
  searchScore,
  type FruitKind,
  type LearnState,
} from '@/lib/ai-tree'

/**
 * The interactive part of /ai-learning-tree: the 3D stage and its controls, the
 * side panel, progress, and the plain outline of the same data.
 *
 * The outline is rendered on the server, so the page is complete without
 * JavaScript or WebGL. The 3D code (lib/ai-tree-scene.ts) is fetched only after
 * the page is idle on wide screens, or when a visitor asks for it on a phone.
 */

// ── Browser state ─────────────────────────────────────────────────────────────

const LEGACY_KEY = 'ai-learning-tree:v1'
const PROFILE_KEY = 'ai-learning-tree:profile'
const dataKey = (email: string) => `ai-learning-tree:v1:${email}`
const NO_STATES: Record<string, LearnState> = {}
const PANEL_WIDTH = 376
const TOOLS_WIDTH = 348

type Profile = { email: string | null; states: Record<string, LearnState> }
const NO_PROFILE: Profile = { email: null, states: NO_STATES }

/**
 * Each visitor's progress. Once they add an email, progress is saved in this
 * browser's localStorage under that email, so several people can share one
 * device and each keep their own tree. Until then it lasts for the visit.
 * Nothing is sent to a server. Storage can be blocked, so every call is guarded.
 */
const progressStore = (() => {
  let cache: Profile | null = null
  const listeners = new Set<() => void>()

  const read = (key: string): Record<string, LearnState> => {
    const out: Record<string, LearnState> = {}
    try {
      const raw: unknown = JSON.parse(window.localStorage.getItem(key) ?? '{}')
      if (raw && typeof raw === 'object') {
        for (const [id, value] of Object.entries(raw)) {
          if (BY_ID.has(id) && (value === 1 || value === 2)) out[id] = value
        }
      }
    } catch {
      // Storage unavailable or corrupt: start empty.
    }
    return out
  }
  const load = (): Profile => {
    let email: string | null = null
    try {
      email = window.localStorage.getItem(PROFILE_KEY)
    } catch {
      // Storage unavailable: progress lasts for this visit.
    }
    // Progress saved before profiles existed is kept and moves to the first email added.
    return { email, states: read(email ? dataKey(email) : LEGACY_KEY) }
  }
  const save = (profile: Profile) => {
    cache = profile
    if (profile.email) {
      try {
        window.localStorage.setItem(PROFILE_KEY, profile.email)
        window.localStorage.setItem(dataKey(profile.email), JSON.stringify(profile.states))
      } catch {
        // Progress still works for this visit.
      }
    }
    listeners.forEach((listener) => listener())
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key && !event.key.startsWith('ai-learning-tree:')) return
    cache = null
    listeners.forEach((listener) => listener())
  }
  return {
    subscribe(listener: () => void) {
      listeners.add(listener)
      window.addEventListener('storage', onStorage)
      return () => {
        listeners.delete(listener)
        window.removeEventListener('storage', onStorage)
      }
    },
    get: () => (cache ??= load()),
    getServer: () => NO_PROFILE,
    set(id: string, state: LearnState) {
      const current = cache ?? load()
      const states = { ...current.states }
      if (state === 0) delete states[id]
      else states[id] = state
      save({ email: current.email, states })
    },
    /** Start saving under an email. Anything marked so far is kept, merged with what that email already has here. */
    signIn(email: string) {
      const current = cache ?? load()
      const states = read(dataKey(email))
      for (const [id, state] of Object.entries(current.states)) {
        if ((states[id] ?? 0) < state) states[id] = state
      }
      save({ email, states })
      try {
        window.localStorage.removeItem(LEGACY_KEY)
      } catch {
        // Nothing to clean up.
      }
    },
    /** Stop using this email on this device. Its saved progress stays, ready for the next time. */
    signOut() {
      try {
        window.localStorage.removeItem(PROFILE_KEY)
      } catch {
        // Nothing to clear.
      }
      save({ email: null, states: {} })
    },
  }
})()

/** The selected node is the URL hash, so any node can be shared as a link. */
const hashStore = (() => {
  const listeners = new Set<() => void>()
  const emit = () => listeners.forEach((listener) => listener())
  return {
    subscribe(listener: () => void) {
      listeners.add(listener)
      window.addEventListener('hashchange', emit)
      return () => {
        listeners.delete(listener)
        window.removeEventListener('hashchange', emit)
      }
    },
    get(): string | null {
      let id = window.location.hash.slice(1)
      try {
        id = decodeURIComponent(id)
      } catch {
        // Keep the raw value; it will not match a node.
      }
      return BY_ID.has(id) ? id : null
    },
    getServer: (): string | null => null,
    set(id: string | null) {
      const url = id ? `#${id}` : window.location.pathname + window.location.search
      window.history.replaceState(null, '', url)
      emit()
    },
  }
})()

const WIDE_QUERY = '(min-width: 768px)'
const subscribeWide = (listener: () => void) => {
  const query = window.matchMedia(WIDE_QUERY)
  query.addEventListener('change', listener)
  return () => query.removeEventListener('change', listener)
}
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// ── Small pieces ──────────────────────────────────────────────────────────────

function TreeIcon({ icon, size = 18 }: { icon: string; size?: number }) {
  return (
    <svg className="tree-icon" width={size} height={size} aria-hidden="true" focusable="false">
      <use href={`#${iconId(icon)}`} />
    </svg>
  )
}

/** Kind is shown by shape as well as colour: apple, pear, cluster of berries. */
function KindGlyph({ kind, size = 14 }: { kind: TreeKind; size?: number }) {
  return (
    <svg className={`tree-glyph k-${kind}`} width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      {kind === 'concept' && (
        <>
          <circle cx="8" cy="9.6" r="5.4" />
          <path d="M8 4.4c.6-2.3 2.6-3 4.2-2.7-.1 1.8-1.5 3.1-4.2 2.7z" />
        </>
      )}
      {kind === 'tool' && (
        <path d="M8 1.6c1.2 0 1.9 1 2 2.4.1 1.5 2.4 3 2.4 5.7A4.4 4.4 0 0 1 8 14.2a4.4 4.4 0 0 1-4.4-4.5c0-2.7 2.3-4.2 2.4-5.7.1-1.4.8-2.4 2-2.4z" />
      )}
      {kind === 'course' && (
        <>
          <circle cx="5" cy="5.6" r="3.1" />
          <circle cx="11" cy="5.6" r="3.1" />
          <circle cx="8" cy="10.8" r="3.1" />
        </>
      )}
      {kind === 'branch' && <path d="M7 15V9.6L3.2 5.8l1.4-1.4L7 6.8V1h2v3.8l2.4-2.4 1.4 1.4L9 7.6V15z" />}
    </svg>
  )
}

function Ripeness({ state }: { state: LearnState }) {
  return <i className="tree-ripeness" data-state={state} aria-hidden="true" />
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

function NodeLinks({ node }: { node: TreeNode }) {
  const links = LINK_KEYS.filter((key) => node.links?.[key])
  if (links.length === 0) return null
  return (
    <ul className="tree-links">
      {links.map((key) => {
        const url = node.links![key]!
        return (
          <li key={key}>
            <a href={url} target="_blank" rel={isOwnLink(url) ? 'noopener' : 'noopener noreferrer'}>
              <span>{LINK_LABELS[key]}</span>
              <em>{hostOf(url)}</em>
              <ArrowUpRight size={14} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

// ── The explorer ──────────────────────────────────────────────────────────────

type SceneState = 'idle' | 'loading' | 'ready' | 'unavailable'

export default function AiTreeExplorer() {
  const profile = useSyncExternalStore(progressStore.subscribe, progressStore.get, progressStore.getServer)
  const states = profile.states
  const selectedId = useSyncExternalStore(hashStore.subscribe, hashStore.get, hashStore.getServer)
  const wide = useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE_QUERY).matches,
    () => false,
  )

  const [hidden, setHidden] = useState<FruitKind[]>([])
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [guided, setGuided] = useState(false)
  const [opened, setOpened] = useState(false)
  const [sceneState, setSceneState] = useState<SceneState>('idle')
  const [copied, setCopied] = useState(false)
  const [email, setEmail] = useState('')

  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const labelsRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const sceneRef = useRef<TreeSceneHandle | null>(null)
  const focusPanel = useRef(false)
  const listId = useId()

  const selected = selectedId ? BY_ID.get(selectedId) : undefined
  const want3d = wide || opened

  const select = useCallback((id: string | null, options?: { focus?: boolean; reveal?: boolean }) => {
    if (options?.focus) focusPanel.current = true
    hashStore.set(id)
    if (id && options?.reveal && window.matchMedia(WIDE_QUERY).matches) {
      stageRef.current?.scrollIntoView({ block: 'start', behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    }
  }, [])

  // Load and start the 3D scene once it is wanted; the outline does not wait for it.
  useEffect(() => {
    if (!want3d) return
    const canvas = canvasRef.current
    const labels = labelsRef.current
    if (!canvas || !labels) return
    let cancelled = false
    let handle: TreeSceneHandle | undefined

    const start = async () => {
      setSceneState('loading')
      try {
        const { createTreeScene } = await import('@/lib/ai-tree-scene')
        if (cancelled) return
        handle = createTreeScene(canvas, {
          labels,
          reducedMotion: prefersReducedMotion(),
          onSelect: (id) => hashStore.set(id),
        })
        sceneRef.current = handle
        setSceneState('ready')
      } catch {
        // No WebGL: the outline below is the page.
        if (!cancelled) setSceneState('unavailable')
      }
    }
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => void start(), { timeout: 1200 })
      : window.setTimeout(() => void start(), 300)

    return () => {
      cancelled = true
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      else window.clearTimeout(idle)
      handle?.destroy()
      sceneRef.current = null
    }
  }, [want3d])

  useEffect(() => {
    if (sceneState === 'ready') sceneRef.current?.setStates(states)
  }, [states, sceneState])

  useEffect(() => {
    if (sceneState === 'ready') sceneRef.current?.setHidden(hidden)
  }, [hidden, sceneState])

  useEffect(() => {
    if (sceneState === 'ready') {
      sceneRef.current?.setInset(wide ? TOOLS_WIDTH : 0, selectedId && wide ? PANEL_WIDTH : 0)
      sceneRef.current?.select(selectedId)
    }
    if (selectedId && focusPanel.current) headingRef.current?.focus({ preventScroll: true })
    focusPanel.current = false
  }, [selectedId, sceneState, wide])

  // "/" focuses search; Escape closes the panel.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const typing = Boolean(target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)))
      if (event.key === '/' && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault()
        searchRef.current?.focus()
      } else if (event.key === 'Escape' && !typing && hashStore.get()) {
        hashStore.set(null)
        setGuided(false)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const results = useMemo(() => {
    if (!query.trim()) return []
    return FLAT.filter((entry) => entry.node.kind === 'branch' || !hidden.includes(entry.node.kind))
      .map((entry) => ({ entry, score: searchScore(entry, query) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || a.entry.order - b.entry.order)
      .slice(0, 8)
      .map((item) => item.entry)
  }, [query, hidden])

  const learnedTotal = FRUITS.filter((entry) => states[entry.node.id] === 2).length
  const branchProgress = useMemo(
    () =>
      MAIN_BRANCHES.map((node) => {
        const fruits = fruitsUnder(node.id)
        return { node, total: fruits.length, learned: fruits.filter((entry) => states[entry.node.id] === 2).length }
      }),
    [states],
  )

  const choose = (id: string) => {
    setQuery('')
    setSearchOpen(false)
    select(id, { focus: true, reveal: true })
  }

  const step = (delta: number) => {
    const next = FLAT[(selected ? selected.order + delta + FLAT.length : 0) % FLAT.length]
    select(next.node.id)
  }

  const toggleGuided = () => {
    if (guided) return setGuided(false)
    setGuided(true)
    if (!selected) select(FLAT[0].node.id, { reveal: true })
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard blocked: the address bar already holds the link.
    }
  }

  const stateOf = (id: string): LearnState => states[id] ?? 0

  const nodeButton = (id: string) => {
    const entry = BY_ID.get(id)
    if (!entry) return null
    return (
      <button key={id} type="button" className="tree-chip" onClick={() => select(id)}>
        <TreeIcon icon={entry.node.icon} size={15} />
        {entry.node.name}
        {entry.node.kind !== 'branch' && <Ripeness state={stateOf(id)} />}
      </button>
    )
  }

  const outline = (nodes: TreeNode[]) => (
    <ul>
      {nodes.map((node) => {
        const fruit = node.kind !== 'branch'
        const state = stateOf(node.id)
        return (
          <li key={node.id} id={`o-${node.id}`} data-kind={node.kind} className={node.id === selectedId ? 'is-selected' : undefined}>
            <div className="tree-item">
              <TreeIcon icon={node.icon} />
              <a
                href={`#${node.id}`}
                className="tree-item-name"
                onClick={(event) => {
                  event.preventDefault()
                  select(node.id, { focus: true, reveal: true })
                }}
              >
                {node.name}
              </a>
              <span className={`tree-kind k-${node.kind}`}>
                <KindGlyph kind={node.kind} size={12} />
                {KIND_LABELS[node.kind]}
              </span>
              {fruit && (
                <button
                  type="button"
                  className="tree-state"
                  data-state={state}
                  onClick={() => progressStore.set(node.id, ((state + 1) % 3) as LearnState)}
                  aria-label={`${node.name}: ${STATE_LABELS[state]}. Change status`}
                >
                  <Ripeness state={state} />
                  {STATE_LABELS[state]}
                </button>
              )}
            </div>
            <p className="tree-item-summary">{node.summary}</p>
            <NodeLinks node={node} />
            {node.children && outline(node.children)}
          </li>
        )
      })}
    </ul>
  )

  const panelOpen = Boolean(selected)
  const stageClass = ['tree-stage', `is-${sceneState}`, opened && 'is-open', panelOpen && 'has-panel'].filter(Boolean).join(' ')

  return (
    <div className="tree" data-hide={hidden.join(' ') || undefined}>
      <section className="section tight tree-stage-section" aria-label="Interactive tree">
        <div className="wrap">
          <div ref={stageRef} className={stageClass}>
            <div className="tree-canvas">
              <canvas ref={canvasRef} aria-hidden="true" />
              <div ref={labelsRef} className="tree-labels" aria-hidden="true" />
              <p className="tree-loading" aria-hidden={sceneState === 'ready'}>
                {sceneState === 'unavailable' ? '3D is not available in this browser. The full tree is in the outline below.' : 'Growing the tree…'}
              </p>
              <p className="tree-hint" aria-hidden="true">
                Drag to turn · click a fruit · click, then scroll to zoom
              </p>
            </div>

            {sceneState !== 'unavailable' && (
              <div className="tree-open3d">
                <p>The tree is easier to explore in 3D on a larger screen. The full outline is below.</p>
                <button type="button" className="btn" onClick={() => setOpened(true)}>
                  <Box size={16} aria-hidden="true" /> Explore the tree in 3D
                </button>
              </div>
            )}
            {sceneState === 'unavailable' && <p className="tree-open3d">3D is not available in this browser. The full tree is in the outline below.</p>}

            <div className="tree-tools">
              <div className="tree-search" role="search">
                <Search size={16} aria-hidden="true" />
                <input
                  ref={searchRef}
                  type="search"
                  role="combobox"
                  aria-label="Search the tree"
                  aria-expanded={searchOpen && results.length > 0}
                  aria-controls={listId}
                  aria-autocomplete="list"
                  aria-activedescendant={searchOpen && results[active] ? `${listId}-${active}` : undefined}
                  placeholder="Search: RAG, PyTorch, ontology…"
                  autoComplete="off"
                  spellCheck={false}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value)
                    setActive(0)
                    setSearchOpen(true)
                  }}
                  onFocus={() => setSearchOpen(true)}
                  onBlur={() => setSearchOpen(false)}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowDown' && results.length) {
                      event.preventDefault()
                      setActive((active + 1) % results.length)
                    } else if (event.key === 'ArrowUp' && results.length) {
                      event.preventDefault()
                      setActive((active - 1 + results.length) % results.length)
                    } else if (event.key === 'Enter' && results.length) {
                      event.preventDefault()
                      choose((results[active] ?? results[0]).node.id)
                    } else if (event.key === 'Escape') {
                      setQuery('')
                      event.currentTarget.blur()
                    }
                  }}
                />
                <kbd aria-hidden="true">/</kbd>
                {searchOpen && query.trim() !== '' && (
                  <ul id={listId} role="listbox" className="tree-results" aria-label="Matching nodes">
                    {results.length === 0 && <li className="tree-results-empty">Nothing on the tree matches.</li>}
                    {results.map((entry, index) => (
                      <li
                        key={entry.node.id}
                        id={`${listId}-${index}`}
                        role="option"
                        aria-selected={index === active}
                        className={index === active ? 'is-active' : undefined}
                        // Keep focus in the input so the list does not close before the click lands.
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => choose(entry.node.id)}
                        onMouseEnter={() => setActive(index)}
                      >
                        <TreeIcon icon={entry.node.icon} size={16} />
                        <span>{entry.node.name}</span>
                        <em>{entry.parentId ? BY_ID.get(entry.parentId)?.node.name : roleLabel(entry.node)}</em>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="tree-filters" role="group" aria-label="Show or hide kinds">
                {FRUIT_KINDS.map((kind) => {
                  const on = !hidden.includes(kind)
                  return (
                    <button
                      key={kind}
                      type="button"
                      className={`tree-filter k-${kind}`}
                      aria-pressed={on}
                      onClick={() => setHidden(on ? [...hidden, kind] : hidden.filter((item) => item !== kind))}
                    >
                      <KindGlyph kind={kind} />
                      {kind === 'concept' ? 'Concepts' : kind === 'tool' ? 'Tools' : 'Courses'}
                    </button>
                  )
                })}
              </div>

              <div className="tree-total">
                <p>
                  <strong>{learnedTotal}</strong> of {FRUITS.length} learned
                </p>
                <span className="tree-bar" aria-hidden="true">
                  <span style={{ width: `${(learnedTotal / FRUITS.length) * 100}%` }} />
                </span>
                {profile.email ? (
                  <p className="tree-profile">
                    <span>
                      <Check size={14} aria-hidden="true" /> Saving for <strong>{profile.email}</strong>
                    </span>
                    <button type="button" onClick={() => progressStore.signOut()}>
                      Not you?
                    </button>
                  </p>
                ) : (
                  <form
                    className="tree-profile-form"
                    onSubmit={(event) => {
                      event.preventDefault()
                      const value = email.trim().toLowerCase()
                      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return
                      progressStore.signIn(value)
                      setEmail('')
                    }}
                  >
                    <label htmlFor={`${listId}-email`}>Make this tree yours: add your email to keep your progress</label>
                    <div>
                      <input
                        id={`${listId}-email`}
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                      />
                      <button type="submit">Save</button>
                    </div>
                    <small>Stays in this browser. Never sent anywhere.</small>
                  </form>
                )}
              </div>
            </div>

            <div className="tree-dock">
              <div className="tree-legend" aria-label="Legend">
                <p className="tree-legend-title">Shape is the kind</p>
                <ul>
                  {FRUIT_KINDS.map((kind) => (
                    <li key={kind}>
                      <KindGlyph kind={kind} /> {KIND_LABELS[kind]}
                    </li>
                  ))}
                </ul>
                <p className="tree-legend-title">Ripeness is your progress</p>
                <ul>
                  {STATE_LABELS.map((label, index) => (
                    <li key={label}>
                      <Ripeness state={index as LearnState} /> {label}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="tree-actions">
                <button type="button" className="tree-action" aria-pressed={guided} onClick={toggleGuided}>
                  <Route size={15} aria-hidden="true" /> Guided route
                </button>
                <button type="button" className="tree-action only-3d" onClick={() => sceneRef.current?.reset()}>
                  <RotateCcw size={15} aria-hidden="true" /> Reset view
                </button>
                <button type="button" className="tree-action is-icon only-3d" aria-label="Zoom out" onClick={() => sceneRef.current?.zoom(1.25)}>
                  <Minus size={15} aria-hidden="true" />
                </button>
                <button type="button" className="tree-action is-icon only-3d" aria-label="Zoom in" onClick={() => sceneRef.current?.zoom(0.8)}>
                  <Plus size={15} aria-hidden="true" />
                </button>
              </div>
            </div>

            {selected && (
              <aside className="tree-panel" aria-label="Selected node">
                <div className="tree-panel-top">
                  <span className={`tree-kind k-${selected.node.kind}`}>
                    <KindGlyph kind={selected.node.kind} />
                    {selected.depth === 0 ? roleLabel(selected.node) : KIND_LABELS[selected.node.kind]}
                  </span>
                  <button
                    type="button"
                    className="tree-close"
                    aria-label="Close"
                    onClick={() => {
                      select(null)
                      setGuided(false)
                    }}
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>

                {guided && (
                  <div className="tree-guide">
                    <button type="button" className="tree-action is-icon" aria-label="Previous in the route" onClick={() => step(-1)}>
                      <ArrowLeft size={15} aria-hidden="true" />
                    </button>
                    <p aria-live="polite">
                      Step {selected.order + 1} of {FLAT.length}
                    </p>
                    <button type="button" className="tree-action" onClick={() => step(1)}>
                      Next <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                )}

                <h2 ref={headingRef} tabIndex={-1} className="tree-panel-title">
                  <TreeIcon icon={selected.node.icon} size={24} />
                  {selected.node.name}
                </h2>
                <p className="tree-panel-summary">{selected.node.summary}</p>

                {selected.node.kind !== 'branch' && (
                  <div className="tree-status" role="radiogroup" aria-label="Your progress on this node">
                    {STATE_LABELS.map((label, index) => (
                      <button
                        key={label}
                        type="button"
                        role="radio"
                        aria-checked={stateOf(selected.node.id) === index}
                        onClick={() => progressStore.set(selected.node.id, index as LearnState)}
                      >
                        <Ripeness state={index as LearnState} />
                        {label}
                      </button>
                    ))}
                  </div>
                )}

                <h3 className="tree-panel-label">Comes under</h3>
                {selected.trail.length > 0 ? (
                  <p className="tree-trail">{selected.trail.map((id) => nodeButton(id))}</p>
                ) : (
                  <p className="tree-panel-note">This is a main part of the tree: the {roleLabel(selected.node).toLowerCase()}.</p>
                )}

                {(selected.node.prerequisites?.length ?? 0) > 0 && (
                  <>
                    <h3 className="tree-panel-label">Learn this first</h3>
                    <p className="tree-trail">{selected.node.prerequisites!.map((id) => nodeButton(id))}</p>
                  </>
                )}

                {selected.node.links && (
                  <>
                    <h3 className="tree-panel-label">Links</h3>
                    <NodeLinks node={selected.node} />
                  </>
                )}

                {selected.node.children && (
                  <>
                    <h3 className="tree-panel-label">
                      On this branch · {fruitsUnder(selected.node.id).filter((entry) => stateOf(entry.node.id) === 2).length} of{' '}
                      {fruitsUnder(selected.node.id).length} learned
                    </h3>
                    <p className="tree-trail">{selected.node.children.map((child) => nodeButton(child.id))}</p>
                  </>
                )}

                <button type="button" className="tree-copy" onClick={() => void copyLink()}>
                  {copied ? <Check size={14} aria-hidden="true" /> : <Link2 size={14} aria-hidden="true" />}
                  <span aria-live="polite">{copied ? 'Link copied' : 'Copy link to this node'}</span>
                </button>
              </aside>
            )}
          </div>
        </div>
      </section>

      <section className="section tight" aria-labelledby="tree-progress-title">
        <div className="wrap">
          <h2 id="tree-progress-title" className="h3">
            Your progress, branch by branch
          </h2>
          <ol className="tree-branches">
            {branchProgress.map(({ node, total, learned }) => (
              <li key={node.id}>
                <button type="button" onClick={() => select(node.id, { focus: true, reveal: true })}>
                  <span className="tree-branch-role">{roleLabel(node)}</span>
                  <span className="tree-branch-name">
                    <TreeIcon icon={node.icon} size={16} />
                    {node.name}
                  </span>
                  <span className="tree-branch-count">
                    {learned} of {total} learned
                  </span>
                  <span className="tree-bar" aria-hidden="true">
                    <span style={{ width: `${total ? (learned / total) * 100 : 0}%` }} />
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <p className="tree-note">
            {profile.email
              ? `Your progress is saved in this browser for ${profile.email}. Your email and progress stay on this device; nothing is sent anywhere.`
              : 'Add your email in the tree above to keep your progress. Your email and progress stay in this browser; nothing is sent anywhere.'}
          </p>
        </div>
      </section>

      <section className="section tight" aria-labelledby="tree-outline-title">
        <div className="wrap">
          <h2 id="tree-outline-title" className="h2">
            The whole tree as an outline
          </h2>
          <p className="lede">
            The same {FLAT.length} nodes in reading order, from the roots to the crown. Follow it top to bottom, or pick a name to see what it comes under and what to learn first.
          </p>
          <div className="tree-outline">
            {AI_LEARNING_TREE.map((node) => (
              <section key={node.id} id={`o-${node.id}`} data-kind="branch" className={node.id === selectedId ? 'is-selected' : undefined}>
                <p className="tree-outline-role">{roleLabel(node)}</p>
                <h3>
                  <TreeIcon icon={node.icon} size={22} />
                  <a
                    href={`#${node.id}`}
                    onClick={(event) => {
                      event.preventDefault()
                      select(node.id, { focus: true, reveal: true })
                    }}
                  >
                    {node.name}
                  </a>
                </h3>
                <p className="tree-item-summary">{node.summary}</p>
                <NodeLinks node={node} />
                {node.children && outline(node.children)}
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
