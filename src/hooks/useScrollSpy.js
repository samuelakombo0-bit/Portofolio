import { useEffect, useRef, useState } from 'react'

// Renvoie la section visible et une ref pour la barre de progression.
export function useScrollSpy(sections) {
  const [current, setCurrent] = useState(null)
  const progressRef = useRef(null)

  useEffect(() => {
    function update() {
      const max = document.documentElement.scrollHeight - innerHeight
      progressRef.current?.style.setProperty('--progress', max > 0 ? Math.min(scrollY / max, 1) : 0)

      const visible = sections.findLast(({ id }) => {
        const element = document.getElementById(id)
        return element && element.getBoundingClientRect().top < innerHeight * 0.45
      })
      setCurrent(visible?.id ?? null)
    }

    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [sections])

  return { current, progressRef }
}
