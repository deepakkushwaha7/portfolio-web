import { readFileSync } from 'fs'
import path from 'path'

import { ImageResponse } from 'next/og'

/** Shared Open Graph card: 1200×630, the site's knowledge-graph motif. */
export const OG_SIZE = { width: 1200, height: 630 }

// Deterministic node positions for the knowledge-graph motif.
const NODES = [
  [820, 120, 14], [960, 210, 9], [1080, 130, 11], [900, 330, 18], [1040, 380, 10],
  [1120, 280, 8], [780, 440, 10], [940, 500, 12], [1090, 520, 9], [720, 280, 8],
]
const EDGES = [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [2, 5], [3, 6], [6, 7], [7, 8], [4, 8], [0, 9], [9, 3], [9, 6]]

export function ogCard(input: { heading: string; subheading: string; footer: string; headingSize?: number }) {
  const font = readFileSync(
    path.join(process.cwd(), 'node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf'),
  )
  const headingSize = input.headingSize ?? 84

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#06070a',
          color: '#f2efe6',
          fontFamily: 'Geist',
          position: 'relative',
        }}
      >
        <svg width="1200" height="630" style={{ position: 'absolute', left: 0, top: 0 }}>
          {EDGES.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={NODES[a][0]}
              y1={NODES[a][1]}
              x2={NODES[b][0]}
              y2={NODES[b][1]}
              stroke="#c8ff4d"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />
          ))}
          {NODES.map(([x, y, r], index) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={index % 3 === 0 ? '#c8ff4d' : '#f2efe6'} />
          ))}
        </svg>

        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: '#c8ff4d',
              color: '#0b0f00',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
            }}
          >
            dk
          </div>
          <div style={{ fontSize: 26, letterSpacing: 1 }}>deepakkushwaha.com</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: headingSize >= 80 ? 700 : 620 }}>
          <div style={{ fontSize: headingSize, lineHeight: headingSize >= 80 ? 1 : 1.1, letterSpacing: headingSize >= 80 ? -4 : -1.5 }}>
            {input.heading}
          </div>
          <div style={{ fontSize: 34, lineHeight: 1.25, color: '#c4c1b6' }}>{input.subheading}</div>
        </div>

        <div style={{ display: 'flex', gap: 14, fontSize: 22, color: '#c8ff4d' }}>{input.footer}</div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: 'Geist', data: font, style: 'normal', weight: 400 }] },
  )
}
