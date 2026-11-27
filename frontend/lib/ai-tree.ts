/**
 * Read-only helpers over content/ai-learning-tree.data.ts: a flat index in
 * learning order, parents, main branches and counts. No 3D code lives here, so
 * the page, the outline and the tests can use it without loading three.js.
 */
import { AI_LEARNING_TREE, type TreeKind, type TreeNode } from '@/content/ai-learning-tree.data'

export type FruitKind = Exclude<TreeKind, 'branch'>

/** 0 not started, 1 in progress, 2 learned. */
export type LearnState = 0 | 1 | 2

export const STATE_LABELS = ['Not started', 'In progress', 'Learned'] as const

export const KIND_LABELS: Record<TreeKind, string> = {
  branch: 'Branch',
  concept: 'Concept',
  tool: 'Tool or package',
  course: 'Course or resource',
}

export const FRUIT_KINDS: FruitKind[] = ['concept', 'tool', 'course']

export type FlatNode = {
  node: TreeNode
  /** Position in the recommended learning order (the order of the data file). */
  order: number
  depth: number
  parentId: string | null
  /** The top-level section this node belongs to (itself, for a top-level node). */
  mainId: string
  /** Ids from the top-level section down to the parent. */
  trail: string[]
}

function flatten(nodes: TreeNode[]): FlatNode[] {
  const out: FlatNode[] = []
  const walk = (node: TreeNode, depth: number, trail: string[]) => {
    out.push({
      node,
      order: out.length,
      depth,
      parentId: trail[trail.length - 1] ?? null,
      mainId: trail[0] ?? node.id,
      trail,
    })
    for (const child of node.children ?? []) walk(child, depth + 1, [...trail, node.id])
  }
  for (const node of nodes) walk(node, 0, [])
  return out
}

function validate(flat: FlatNode[]): void {
  const ids = new Set<string>()
  for (const { node } of flat) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(node.id)) throw new Error(`AI Learning Tree: id "${node.id}" must be kebab-case`)
    if (ids.has(node.id)) throw new Error(`AI Learning Tree: duplicate id "${node.id}"`)
    ids.add(node.id)
    if (node.kind !== 'branch' && node.children?.length) {
      throw new Error(`AI Learning Tree: "${node.id}" has children, so its kind must be "branch"`)
    }
    if (node.kind === 'branch' && !node.children?.length) {
      throw new Error(`AI Learning Tree: branch "${node.id}" has no children`)
    }
  }
  for (const { node } of flat) {
    for (const id of node.prerequisites ?? []) {
      if (!ids.has(id)) throw new Error(`AI Learning Tree: "${node.id}" lists an unknown prerequisite "${id}"`)
    }
  }
}

export const FLAT: FlatNode[] = flatten(AI_LEARNING_TREE)
validate(FLAT)

export const BY_ID: ReadonlyMap<string, FlatNode> = new Map(FLAT.map((entry) => [entry.node.id, entry]))

/** Everything that is not a branch: the nodes a learner can mark as learned. */
export const FRUITS: FlatNode[] = FLAT.filter((entry) => entry.node.kind !== 'branch')

export const MAIN_BRANCHES: TreeNode[] = AI_LEARNING_TREE

/** The fruits on or under a node. */
export function fruitsUnder(id: string): FlatNode[] {
  return FRUITS.filter((entry) => entry.trail.includes(id))
}

/** Site articles are stored as absolute URLs; this is true for links to this site. */
export function isOwnLink(url: string): boolean {
  return url.startsWith('https://deepakkushwaha.com/')
}

export const LINK_LABELS = { learn: 'Learn', docs: 'Docs', deeper: 'Deeper' } as const
export type LinkKey = keyof typeof LINK_LABELS
export const LINK_KEYS: LinkKey[] = ['learn', 'docs', 'deeper']

/** Simple, forgiving match used by the search box. Higher is better; 0 is no match. */
export function searchScore(entry: FlatNode, query: string): number {
  const q = query.trim().toLowerCase()
  if (!q) return 0
  const name = entry.node.name.toLowerCase()
  if (name === q || entry.node.id === q) return 100
  if (name.startsWith(q)) return 80
  if (name.split(/[\s,:()]+/).some((word) => word.startsWith(q))) return 60
  if (name.includes(q)) return 40
  if (entry.node.id.includes(q.replace(/\s+/g, '-'))) return 30
  if (entry.node.summary.toLowerCase().includes(q)) return 10
  return 0
}

/** The id of an icon's <symbol> in the sprite (components/AiTreeIconSprite.tsx). */
export function iconId(icon: string): string {
  return `ti-${icon.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
}

export const ROLE_LABELS = { roots: 'Roots', trunk: 'Trunk', crown: 'Crown', branch: 'Branch' } as const

export function roleLabel(node: TreeNode): string {
  return ROLE_LABELS[node.role ?? 'branch']
}
