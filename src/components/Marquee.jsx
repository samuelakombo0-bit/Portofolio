import { Fragment, useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../hooks/device.js'

const COPIES = 4

// Bande défilante, qui accélère avec le défilement de la page.
export default function Marquee({ words }) {
  const trackRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion) return undefined
    const track = trackRef.current
    let animation = 0
    let position = 0
    let boost = 0
    let previousTime = performance.now()
    let previousScroll = scrollY

    function animate(time) {
      const delta = Math.min(time - previousTime, 50)
      previousTime = time
      boost += (Math.min(Math.abs(scrollY - previousScroll) * 0.02, 0.6) - boost) * 0.1
      previousScroll = scrollY
      position = (position + delta * (0.05 + boost)) % (track.scrollWidth / COPIES)
      track.style.transform = `translateX(${-position}px)`
      animation = requestAnimationFrame(animate)
    }

    animation = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animation)
  }, [])

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track" ref={trackRef}>
        {Array.from({ length: COPIES }, (_, copy) => (
          <span className="marquee-group" key={copy}>
            {words.map((word) => (
              <Fragment key={word}><span>{word}</span><i>✳</i></Fragment>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}
