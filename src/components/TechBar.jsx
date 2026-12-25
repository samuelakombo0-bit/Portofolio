import { tools } from '../data/tools.js'
import Reveal from './Reveal.jsx'

function ToolList(props) {
  return (
    <ul className="tech-group" {...props}>
      {tools.map(({ name, logo }) => (
        <li className="tech-pill" key={name}>
          <span className="tech-logo"><img src={logo} width="24" height="24" alt="" /></span>
          {name}
        </li>
      ))}
    </ul>
  )
}

export default function TechBar() {
  return (
    <Reveal className="hero-techline" delay={180}>
      <span className="techline-label">Mes outils</span>
      <div className="tech-bar">
        <div className="tech-track">
          <ToolList />
          {/* Copie décorative, pour un défilement sans coupure. */}
          <ToolList aria-hidden="true" />
        </div>
      </div>
    </Reveal>
  )
}
