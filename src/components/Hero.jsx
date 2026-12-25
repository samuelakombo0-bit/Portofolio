import portrait from '../assets/portrait.webp'
import { profile } from '../data/profile.js'
import { magnetic } from '../hooks/device.js'
import PortraitDots from './PortraitDots.jsx'
import Reveal from './Reveal.jsx'
import TechBar from './TechBar.jsx'

export default function Hero({ theme }) {
  return (
    <section className="hero" id="accueil" aria-labelledby="hero-title">
      <Reveal className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot" /> Étudiant en informatique · Brazzaville</p>
        <h1 id="hero-title">
          <span className="hero-first-line">Le web peut être</span>
          <br className="hero-title-break" />
          <span className="highlight-word highlight-outline">beau et utile.</span>
        </h1>
        <p className="hero-intro">
          Je suis Samuel, développeur web passionné. J’imagine et construis des expériences digitales claires,
          vivantes et pensées pour les personnes qui les utilisent.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projets" {...magnetic}>
            Explorer mes projets <span aria-hidden="true">↘</span>
          </a>
          <a className="btn btn-secondary" href={profile.cv} {...magnetic}>
            Voir mon CV <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-footnote">
          <span className="scroll-indicator" aria-hidden="true">↓</span>
          <span>Fais défiler pour découvrir mon univers</span>
        </div>
      </Reveal>

      <Reveal className="hero-visual" delay={90}>
        <PortraitDots theme={theme} />
        <div className="portrait-backdrop" aria-hidden="true">
          <span className="backdrop-shape backdrop-shape-one" />
          <span className="backdrop-shape backdrop-shape-two" />
          <span className="backdrop-spark">✳</span>
        </div>
        <img className="portrait" src={portrait} width="1054" height="1492" alt={`Portrait de ${profile.name}`} fetchPriority="high" />
        <div className="portrait-note">
          <span className="note-icon" aria-hidden="true">✦</span>
          <span><strong>Curieux de nature</strong><small>Passionné par le digital</small></span>
        </div>
      </Reveal>

      <TechBar />
    </section>
  )
}
