import { profile } from '../data/profile.js'

export default function Brand({ className = '' }) {
  return (
    <a className={`brand ${className}`.trim()} href="#accueil" aria-label={`${profile.name}, accueil`}>
      <svg className="brand-mark" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <path d="M30 0H70A30 30 0 0 1 100 30V70A30 30 0 0 1 70 100H10A10 10 0 0 1 0 90V30A30 30 0 0 1 30 0Z" fill="currentColor" />
        <path className="mark-line" pathLength="1" d="M43.5 38.5A11.5 11.5 0 1 0 32 50A11.5 11.5 0 1 1 20.5 61.5" />
        <path className="mark-line" pathLength="1" d="M54.5 27 66 50" />
        <path className="mark-line mark-slash" pathLength="1" d="M79 24 55.5 76" />
      </svg>
      <span className="brand-name">
        {profile.name}
        <span className="brand-period">.</span>
      </span>
    </a>
  )
}
