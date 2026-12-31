import { useState } from 'react'
import { Photo } from './Sections'

// Shows a photo with a play button, then swaps in the player when it is pressed.
export default function Video({ title, photo, embedUrl, large = false, className = 'video-frame' }) {
  const [pressed, setPressed] = useState(false)
  if (pressed && embedUrl) {
    const src = `${embedUrl}${embedUrl.includes('?') ? '&' : '?'}autoplay=1`
    return (
      <div className={className}>
        <iframe src={src} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      </div>
    )
  }
  return (
    <div className={className}>
      <Photo photo={photo} />
      {pressed ? (
        <p role="status" className="video-note">This video has not been added yet.</p>
      ) : (
        <button type="button" className={large ? 'play center' : 'play'} aria-label={`Play ${title}`} onClick={() => setPressed(true)}>
          <svg width={large ? 34 : 26} viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1l11 7-11 7z" fill="#fff" /></svg>
        </button>
      )}
    </div>
  )
}
