import { useEffect, useRef, useState } from 'react'
import { profile, sections } from '../data/profile.js'
import { magnetic } from '../hooks/device.js'
import { useScrollSpy } from '../hooks/useScrollSpy.js'
import Brand from './Brand.jsx'

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={isDark ? 'Activer le thème clair' : 'Activer le thème sombre'}
      onClick={onToggle}
      {...magnetic}
    >
      <svg className="theme-icon theme-icon-moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.2 15.1A8.4 8.4 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
      </svg>
      <svg className="theme-icon theme-icon-sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </svg>
    </button>
  )
}

export default function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { current, progressRef } = useScrollSpy(sections)
  const headerRef = useRef(null)
  const burgerRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return undefined

    function onKeyDown(event) {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      burgerRef.current.focus()
    }
    function onClick(event) {
      if (!headerRef.current.contains(event.target)) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('click', onClick)
    }
  }, [menuOpen])

  return (
    <>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <header className="site-header" ref={headerRef}>
        <Brand />

        <nav className="nav-desktop" aria-label="Navigation principale">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={current === id ? 'is-current' : undefined}
              aria-current={current === id ? 'true' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a className="btn btn-primary header-cta" href="#contact" {...magnetic}>
            Parlons de ton projet <span aria-hidden="true">↗</span>
          </a>
          <button
            ref={burgerRef}
            className={`hamburger${menuOpen ? ' active' : ''}`}
            type="button"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            aria-controls="menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span /><span />
          </button>
        </div>

        <nav className="menu" id="menu" aria-label="Navigation mobile" hidden={!menuOpen} onClick={() => setMenuOpen(false)}>
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
          <a href={profile.cv}>Télécharger mon CV <span aria-hidden="true">↗</span></a>
        </nav>
      </header>
    </>
  )
}
