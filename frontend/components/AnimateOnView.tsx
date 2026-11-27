'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { RotateCcw } from 'lucide-react'

/**
 * Frame for an article illustration. The server-rendered markup shows the
 * finished state, so the figure is complete without JavaScript and for anyone
 * who prefers reduced motion. Otherwise it is "armed" (start state) on mount and
 * plays once when scrolled into view; the replay button runs it again.
 */
export function AnimateOnView({ label, caption, children }: { label: string; caption: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.dataset.anim = 'armed'
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.dataset.anim = 'play'
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const replay = () => {
    const el = ref.current
    if (!el) return
    el.dataset.anim = 'armed'
    void el.offsetWidth // restart the CSS animations
    el.dataset.anim = 'play'
  }

  return (
    <figure ref={ref} className="fig">
      <div className="fig-stage" role="img" aria-label={label}>
        {children}
      </div>
      <figcaption>
        <span>{caption}</span>
        <button type="button" className="fig-replay" onClick={replay} aria-label="Replay the animation">
          <RotateCcw size={13} aria-hidden="true" /> Replay
        </button>
      </figcaption>
    </figure>
  )
}
