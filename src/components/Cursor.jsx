import { useEffect, useRef, useState } from 'react'
import { hasMouse, prefersReducedMotion } from '../hooks/device.js'

const isEnabled = hasMouse && !prefersReducedMotion

function readTarget(x, y) {
  if (document.querySelector('[data-dragging]')) return { state: 'deck', label: 'Glisser', pressed: true }
  const element = document.elementFromPoint(x, y)
  const label = element?.closest('[data-cursor]')?.dataset.cursor
  if (label) return { state: 'deck', label, pressed: false }
  if (element?.closest('input, textarea')) return { state: 'text', label: '', pressed: false }
  if (element?.closest('a, button')) return { state: 'link', label: '', pressed: false }
  return { state: '', label: '', pressed: false }
}

// Anneau qui suit la souris et devient une bulle « Voir », « Code » ou « Glisser » sur les projets.
export default function Cursor() {
  const [{ state, label, pressed }, setTarget] = useState({ state: '', label: '', pressed: false })
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!isEnabled) return undefined
    const position = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }
    let started = false
    let animation = 0

    function refresh() {
      const next = readTarget(target.x, target.y)
      setTarget((previous) => {
        const same = previous.state === next.state && previous.pressed === next.pressed && (previous.label === next.label || !next.label)
        // L'ancien texte reste pendant que la bulle se referme.
        return same ? previous : { ...next, label: next.label || previous.label }
      })
    }

    function follow() {
      const dx = target.x - position.x
      const dy = target.y - position.y
      position.x += dx * 0.25
      position.y += dy * 0.25
      const lean = Math.max(-14, Math.min(14, dx * 0.16))
      ref.current.style.transform = `translate(${position.x}px, ${position.y}px) rotate(${lean}deg)`
      animation = Math.abs(dx) + Math.abs(dy) > 0.2 ? requestAnimationFrame(follow) : 0
    }

    function onPointerMove(event) {
      if (event.pointerType !== 'mouse') return
      target.x = event.clientX
      target.y = event.clientY
      if (!started) Object.assign(position, target)
      started = true
      setVisible(true)
      refresh()
      if (!animation) animation = requestAnimationFrame(follow)
    }

    const onPointerUp = () => setTimeout(refresh, 0)
    const onLeave = () => setVisible(false)

    document.body.classList.add('has-cursor')
    addEventListener('pointermove', onPointerMove, { passive: true })
    addEventListener('pointerup', onPointerUp)
    addEventListener('scroll', refresh, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      cancelAnimationFrame(animation)
      document.body.classList.remove('has-cursor')
      removeEventListener('pointermove', onPointerMove)
      removeEventListener('pointerup', onPointerUp)
      removeEventListener('scroll', refresh)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  if (!isEnabled) return null

  return (
    <div
      ref={ref}
      className={`cursor${visible ? ' is-on' : ''}${pressed ? ' is-pressed' : ''}`}
      data-state={state}
      aria-hidden="true"
    >
      <span className="cursor-ring" />
      <span className="cursor-badge"><i>‹</i><b>{label}</b><i>›</i></span>
    </div>
  )
}
