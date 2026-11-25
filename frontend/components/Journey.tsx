'use client'

import { useEffect, useRef, useState } from 'react'

const CHAPTERS = ['Signal', 'Structure', 'Agents', 'Product', 'Contact']

/**
 * Mounts the 3D walkthrough behind the page content.
 *
 * The WebGL code is fetched only after the page is interactive and idle, so
 * the text content is what the browser paints first. If WebGL is unavailable
 * the CSS backdrop stays in place and the page reads the same.
 */
export default function Journey() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)
  const [stage, setStage] = useState(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let cancelled = false
    let destroy: (() => void) | undefined

    const start = async () => {
      try {
        const { createJourney } = await import('@/lib/journey-scene')
        if (cancelled) return
        destroy = createJourney(canvas, { onStage: setStage }).destroy
        setReady(true)
      } catch {
        // No WebGL: the static backdrop remains.
      }
    }

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => void start(), { timeout: 1500 })
      : window.setTimeout(() => void start(), 400)

    return () => {
      cancelled = true
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      else window.clearTimeout(idle)
      destroy?.()
    }
  }, [])

  return (
    <>
      <div className="journey" aria-hidden="true">
        <div className="journey-backdrop" />
        <canvas ref={canvasRef} className={ready ? 'journey-canvas is-ready' : 'journey-canvas'} />
      </div>
      <ol className={ready ? 'journey-hud is-ready' : 'journey-hud'} aria-hidden="true">
        {CHAPTERS.map((chapter, index) => (
          <li key={chapter} className={index === stage ? 'is-active' : undefined}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            {chapter}
          </li>
        ))}
      </ol>
    </>
  )
}
