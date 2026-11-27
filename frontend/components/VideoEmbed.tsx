'use client'

import { useState } from 'react'
import { Play } from 'lucide-react'

/**
 * YouTube embed that loads only when played. Until then it is a thumbnail and a
 * button, so the player's ~1MB of scripts never touches page speed. Without
 * JavaScript the thumbnail links to the video on YouTube.
 */
export function VideoEmbed({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false)

  if (playing) {
    return (
      <div className="video-embed">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <a
      className="video-embed"
      href={`https://www.youtube.com/watch?v=${id}`}
      onClick={(event) => {
        event.preventDefault()
        setPlaying(true)
      }}
      aria-label={`Play video: ${title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- remote thumbnail, sized by the container */}
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" width={480} height={360} fetchPriority="high" />
      <span className="video-play" aria-hidden="true">
        <Play size={28} />
      </span>
    </a>
  )
}
