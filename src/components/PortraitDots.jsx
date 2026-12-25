import { useEffect, useRef } from 'react'
import { hasMouse, prefersReducedMotion } from '../hooks/device.js'

const DOT_COUNT = 130

function createDots() {
  return Array.from({ length: DOT_COUNT }, (_, index) => ({
    angle: (index / DOT_COUNT) * Math.PI * 8 + (index % 4) * 0.4,
    ring: index % 4,
    size: 1.3 + ((index * 7) % 5) * 0.5,
    color: index % 3,
    offsetX: 0,
    offsetY: 0,
  }))
}

// Points colorés en orbite autour du portrait, qui s'écartent de la souris.
// Le composant transmet aussi la position de la souris (--px, --py) à son parent pour l'effet de profondeur.
export default function PortraitDots({ theme }) {
  const canvasRef = useRef(null)
  const colorsRef = useRef([])
  const drawRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const frame = canvas.parentElement
    const dots = createDots()
    const pointer = { x: -999, y: -999 }
    const depth = { x: 0, y: 0, targetX: 0, targetY: 0 }
    let width = 0
    let height = 0
    let animation = 0

    function draw(time) {
      context.clearRect(0, 0, width, height)
      dots.forEach((dot) => {
        const angle = dot.angle + time * 0.00005 * (dot.ring % 2 ? -1 : 1)
        const cos = Math.cos(angle)
        const sin = Math.sin(angle)
        const grow = dot.ring * 15
        // Superellipse : les points suivent la silhouette de l'arche.
        const power = sin > 0 ? 0.55 : 0.9
        const x = width / 2 + 13 + Math.sign(cos) * Math.abs(cos) ** power * (width / 2 - 70 + grow)
        const y = height / 2 + Math.sign(sin) * Math.abs(sin) ** power * (height / 2 - 66 + grow)

        const dx = x - pointer.x
        const dy = y - pointer.y
        const distance = Math.hypot(dx, dy) || 1
        const push = Math.max(0, 1 - distance / 120) * 46
        dot.offsetX += ((dx / distance) * push - dot.offsetX) * 0.12
        dot.offsetY += ((dy / distance) * push - dot.offsetY) * 0.12

        context.globalAlpha = 0.75 - dot.ring * 0.15
        context.fillStyle = colorsRef.current[dot.color]
        context.beginPath()
        context.arc(x + dot.offsetX, y + dot.offsetY, dot.size, 0, Math.PI * 2)
        context.fill()
      })
    }

    function resize() {
      const ratio = Math.min(devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw(performance.now())
    }

    function animate(time) {
      depth.x += (depth.targetX - depth.x) * 0.07
      depth.y += (depth.targetY - depth.y) * 0.07
      frame.style.setProperty('--px', depth.x.toFixed(3))
      frame.style.setProperty('--py', depth.y.toFixed(3))
      draw(time)
      animation = requestAnimationFrame(animate)
    }

    function onPointerMove(event) {
      const box = canvas.getBoundingClientRect()
      pointer.x = event.clientX - box.left
      pointer.y = event.clientY - box.top
      depth.targetX = (event.clientX / innerWidth - 0.5) * 2
      depth.targetY = (event.clientY / innerHeight - 0.5) * 2
    }

    // L'animation s'arrête quand le portrait n'est plus à l'écran.
    const observer = new IntersectionObserver((entries) => {
      cancelAnimationFrame(animation)
      if (entries.at(-1).isIntersecting && !prefersReducedMotion) animation = requestAnimationFrame(animate)
    })

    drawRef.current = draw
    resize()
    observer.observe(canvas)
    addEventListener('resize', resize)
    if (hasMouse && !prefersReducedMotion) addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      cancelAnimationFrame(animation)
      observer.disconnect()
      removeEventListener('resize', resize)
      removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  // Les couleurs changent avec le thème ; App applique la classe juste après cet effet.
  useEffect(() => {
    const request = requestAnimationFrame(() => {
      const style = getComputedStyle(document.body)
      colorsRef.current = ['--blue', '--violet', '--pink'].map((name) => style.getPropertyValue(name).trim())
      drawRef.current?.(performance.now())
    })
    return () => cancelAnimationFrame(request)
  }, [theme])

  return <canvas className="portrait-dots" ref={canvasRef} aria-hidden="true" />
}
