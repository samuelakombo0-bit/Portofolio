import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import { hasMouse, prefersReducedMotion } from '../hooks/device.js'

const EASE = 'cubic-bezier(0.2, 0.9, 0.25, 1)'

function DeckCard({ project, position, isOpen, ref }) {
  const { id, url, address, capture, cover, Illustration, isCode } = project
  return (
    <a
      ref={ref}
      className="deck-card"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      draggable={false}
      data-pos={position}
      data-open={isOpen}
      data-cursor={isCode ? 'Code' : 'Voir'}
    >
      <span className="deck-inner">
        <span className="browser-bar"><i /><i /><i /><b>{address}</b></span>
        <span className="deck-screen">
          <span className={`deck-cover deck-cover-${id}`}>
            {Illustration ? <Illustration /> : <img src={cover} alt="" loading="lazy" draggable={false} />}
          </span>
          <img className="deck-shot" src={capture} width="1264" height="790" alt="" loading="lazy" draggable={false} />
        </span>
        <span className="deck-glare" />
      </span>
    </a>
  )
}

// Pile de cartes : on glisse pour passer au projet suivant, on clique pour l'ouvrir.
// Les mouvements continus (glisser, incliner) écrivent dans le DOM par des refs,
// pour ne pas relancer un rendu React à chaque pixel.
export default function ProjectDeck({ projects, active, onChange, ref }) {
  const [isOpen, setIsOpen] = useState(false)
  const deckRef = useRef(null)
  const cardsRef = useRef([])
  const dragRef = useRef(null)
  const pointerRef = useRef(null)
  const swallowClickRef = useRef(false)
  const timerRef = useRef(0)

  // Place le centre du cercle sous le curseur, puis ouvre ou referme la capture du site.
  function bloom(index, open, point) {
    const card = cardsRef.current[index]
    const box = card.querySelector('.deck-screen').getBoundingClientRect()
    card.dataset.still = ''
    card.style.setProperty('--mx', point ? `${point.x - box.left}px` : '50%')
    card.style.setProperty('--my', point ? `${point.y - box.top}px` : '50%')
    void card.offsetWidth
    delete card.dataset.still
    setIsOpen(open)
  }

  function resetTilt(card) {
    delete card.dataset.tilting
    if (prefersReducedMotion) return
    const inner = card.querySelector('.deck-inner')
    inner.animate({ transform: 'none' }, { duration: 350, easing: 'ease-out' })
    inner.style.transform = ''
  }

  function show(target, direction = 1, side = -1) {
    const next = (target + projects.length) % projects.length
    if (next === active) {
      bloom(next, true)
      return
    }

    const leaving = cardsRef.current[active]
    const entering = cardsRef.current[next]
    resetTilt(leaving)
    setIsOpen(false)
    onChange(next)

    if (prefersReducedMotion) {
      leaving.style.transform = ''
    } else if (direction > 0) {
      // La carte du dessus part sur le côté, puis revient se ranger sous la pile.
      const away = `translate(${side * 108}%, 10px) rotate(${side * 9}deg)`
      const exit = leaving.animate(
        { transform: [leaving.style.transform || 'none', away] },
        { duration: 240, easing: 'ease-in', fill: 'forwards' },
      )
      leaving.style.zIndex = 4
      exit.finished
        .then(() => {
          leaving.style.zIndex = ''
          leaving.style.transform = ''
          exit.cancel()
          const rest = getComputedStyle(leaving).transform
          leaving.animate({ transform: [away, rest] }, { duration: 460, easing: EASE })
        })
        .catch(() => {})
    } else {
      entering.animate(
        { transform: ['translate(-108%, 10px) rotate(-9deg)', 'none'] },
        { duration: 560, easing: EASE },
      )
    }

    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => bloom(next, true, pointerRef.current), prefersReducedMotion ? 0 : 320)
  }

  useImperativeHandle(ref, () => ({ show }))

  function handlePointerEnter(event) {
    if (event.pointerType !== 'mouse') return
    pointerRef.current = { x: event.clientX, y: event.clientY }
    if (!isOpen) bloom(active, true, pointerRef.current)
  }

  function handlePointerLeave(event) {
    if (event.pointerType !== 'mouse') return
    pointerRef.current = null
    resetTilt(cardsRef.current[active])
    if (!dragRef.current) bloom(active, false, { x: event.clientX, y: event.clientY })
  }

  function handlePointerMove(event) {
    const card = cardsRef.current[active]
    const drag = dragRef.current
    if (event.pointerType === 'mouse') pointerRef.current = { x: event.clientX, y: event.clientY }

    if (drag) {
      drag.dx = event.clientX - drag.x
      if (!drag.moved && Math.abs(drag.dx) > 6) {
        drag.moved = true
        deckRef.current.setPointerCapture(event.pointerId)
        card.dataset.dragging = ''
        resetTilt(card)
      }
      if (drag.moved) card.style.transform = `translateX(${drag.dx}px) rotate(${drag.dx / 34}deg)`
      return
    }

    if (!hasMouse || prefersReducedMotion || event.pointerType !== 'mouse') return
    const box = card.getBoundingClientRect()
    const x = Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1)
    const y = Math.min(Math.max((event.clientY - box.top) / box.height, 0), 1)
    card.dataset.tilting = ''
    card.style.setProperty('--gx', `${x * 100}%`)
    card.style.setProperty('--gy', `${y * 100}%`)
    card.querySelector('.deck-inner').style.transform =
      `perspective(1200px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg)`
  }

  function handlePointerDown(event) {
    if (event.button !== 0) return
    dragRef.current = { x: event.clientX, dx: 0, moved: false, time: performance.now() }
  }

  function endDrag(cancelled) {
    const drag = dragRef.current
    dragRef.current = null
    if (!drag?.moved) return

    swallowClickRef.current = true
    setTimeout(() => { swallowClickRef.current = false }, 60)

    const card = cardsRef.current[active]
    delete card.dataset.dragging
    const distance = Math.abs(drag.dx)
    const isQuick = distance > 30 && distance / (performance.now() - drag.time) > 0.5

    if (!cancelled && (distance > card.offsetWidth * 0.2 || isQuick)) show(active + 1, 1, Math.sign(drag.dx))
    else card.style.transform = ''
  }

  // Un appui relâché hors de la pile ne doit pas laisser un glissement en attente.
  useEffect(() => {
    const clear = () => {
      if (!dragRef.current?.moved) dragRef.current = null
    }
    addEventListener('pointerup', clear)
    return () => {
      removeEventListener('pointerup', clear)
      clearTimeout(timerRef.current)
    }
  }, [])

  // Sans souris, la capture s'ouvre quand la pile arrive à l'écran.
  useEffect(() => {
    if (hasMouse) return undefined
    let timer = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      timer = setTimeout(() => setIsOpen(true), 700)
    }, { threshold: 0.6 })
    observer.observe(deckRef.current)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  return (
    <div
      ref={deckRef}
      className="deck"
      aria-hidden="true"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={() => endDrag(false)}
      onPointerCancel={() => endDrag(true)}
      onDragStart={(event) => event.preventDefault()}
      onClick={(event) => {
        // Un glissement ne doit pas ouvrir le lien ; un simple clic, oui.
        if (swallowClickRef.current) event.preventDefault()
      }}
    >
      {projects.map((project, index) => (
        <DeckCard
          key={project.id}
          ref={(element) => { cardsRef.current[index] = element }}
          project={project}
          position={(index - active + projects.length) % projects.length}
          isOpen={isOpen && index === active}
        />
      ))}
    </div>
  )
}
