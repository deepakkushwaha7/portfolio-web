import { icons, type LucideIcon } from 'lucide-react'
import * as simpleIcons from 'simple-icons'

import type { TreeKind } from '@/content/ai-learning-tree.data'
import { FLAT, iconId } from '@/lib/ai-tree'

/**
 * One hidden SVG sprite holding every icon the AI Learning Tree uses, rendered
 * on the server. Tool logos come from Simple Icons (CC0) and the rest from
 * Lucide (ISC); the page and the side panel reference them with <use>, so no
 * icon library reaches the browser and each path is sent once.
 *
 * An icon name that neither library has falls back to a default for the kind.
 */

const FALLBACK: Record<TreeKind, LucideIcon> = {
  branch: icons.GitBranch,
  concept: icons.Lightbulb,
  tool: icons.Package,
  course: icons.GraduationCap,
}

const pascal = (name: string) =>
  name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')

function resolve(icon: string): { path: string } | { Icon: LucideIcon } | null {
  const [library, name = ''] = icon.split(':')
  if (library === 'si') {
    const found = (simpleIcons as unknown as Record<string, { path: string } | undefined>)[`si${pascal(name)}`]
    return found ? { path: found.path } : null
  }
  const found = (icons as Record<string, LucideIcon | undefined>)[pascal(name)]
  return found ? { Icon: found } : null
}

export function AiTreeIconSprite() {
  const seen = new Map<string, TreeKind>()
  for (const { node } of FLAT) if (!seen.has(node.icon)) seen.set(node.icon, node.kind)

  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {[...seen].map(([icon, kind]) => {
          const resolved = resolve(icon) ?? { Icon: FALLBACK[kind] }
          return (
            <symbol key={icon} id={iconId(icon)} viewBox="0 0 24 24">
              {'path' in resolved ? (
                <path d={resolved.path} fill="currentColor" />
              ) : (
                <resolved.Icon width={24} height={24} strokeWidth={1.75} />
              )}
            </symbol>
          )
        })}
      </defs>
    </svg>
  )
}
