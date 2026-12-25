import { useRef, useState } from 'react'
import { projects } from '../data/projects.js'
import { magnetic } from '../hooks/device.js'
import ProjectDeck from './ProjectDeck.jsx'
import Reveal from './Reveal.jsx'

function ProjectRow({ project, isActive, onSelect }) {
  const { id, type, name, description, url, isCode } = project
  const action = isCode ? 'Voir le code sur GitHub' : 'Voir le site'

  return (
    <article className={`project-row${isActive ? ' is-active' : ''}`}>
      <span className="project-type">{type}</span>
      <h3>
        <button type="button" className="project-pick" aria-expanded={isActive} aria-controls={`projet-${id}`} onClick={onSelect}>
          {name}
        </button>
      </h3>
      <div className="project-more" id={`projet-${id}`}>
        <div>
          <p>{description}</p>
          <a className="text-link" href={url} target="_blank" rel="noopener noreferrer" aria-label={`${action} : ${name}`}>
            {action} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [active, setActive] = useState(0)
  const deckRef = useRef(null)

  return (
    <section className="projects section-wrap" id="projets" aria-labelledby="projects-title">
      <div className="projects-heading">
        <Reveal>
          <div className="section-kicker"><span>02</span> SÉLECTION DE PROJETS</div>
          <h2 className="section-title" id="projects-title">
            Des idées qui prennent<br /><span className="accent-text">forme à l’écran.</span>
          </h2>
        </Reveal>
        <Reveal delay={90}>
          <p>
            Quelques projets web sur lesquels j’ai travaillé. Chaque écran est une occasion d’apprendre et de
            soigner les détails.
          </p>
        </Reveal>
      </div>

      <Reveal className="showcase">
        <div className="deck-column">
          <ProjectDeck ref={deckRef} projects={projects} active={active} onChange={setActive} />
          <div className="deck-controls">
            <span className="deck-count" aria-live="polite">{active + 1} / {projects.length}</span>
            <span className="deck-hint" aria-hidden="true">Glisse les cartes</span>
            <button className="deck-btn" type="button" aria-label="Projet précédent" onClick={() => deckRef.current.show(active - 1, -1)} {...magnetic}>←</button>
            <button className="deck-btn" type="button" aria-label="Projet suivant" onClick={() => deckRef.current.show(active + 1)} {...magnetic}>→</button>
          </div>
        </div>
        <div className="project-list">
          {projects.map((project, index) => (
            <ProjectRow
              key={project.id}
              project={project}
              isActive={index === active}
              onSelect={() => deckRef.current.show(index)}
            />
          ))}
        </div>
      </Reveal>
    </section>
  )
}
