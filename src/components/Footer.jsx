import { socials } from '../data/profile.js'
import Brand from './Brand.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <Brand className="footer-brand" />
      <p>Conçu avec curiosité à Brazzaville <span aria-hidden="true">✳</span></p>
      <div className="footer-links">
        {socials.map(({ label, url }) => (
          <a key={label} href={url} target="_blank" rel="noopener noreferrer">
            {label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </footer>
  )
}
