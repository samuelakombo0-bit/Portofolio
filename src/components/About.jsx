import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section className="about section-wrap" id="apropos" aria-labelledby="about-title">
      <Reveal className="section-kicker"><span>01</span> UN PEU DE CONTEXTE</Reveal>
      <div className="about-layout">
        <Reveal delay={90}>
          <h2 className="section-title" id="about-title">
            Du code, du sens<br />et un peu d’<span className="accent-text">audace.</span>
          </h2>
        </Reveal>
        <Reveal className="about-copy" delay={180}>
          <p>
            Je m’appelle Samuel Yoka. Étudiant en Licence 2 de Système Informatique et Génie Logiciel, je
            m’intéresse autant à la technique qu’à la façon dont une interface se fait comprendre.
          </p>
          <p>
            J’aime transformer une idée en site concret : une structure solide, une expérience fluide et une
            identité visuelle qui lui ressemble. J’apprends à chaque projet et je cherche toujours à faire mieux
            que le précédent.
          </p>
          <a className="text-link" href="#contact">Faisons connaissance <span aria-hidden="true">↗</span></a>
        </Reveal>
      </div>
      <div className="about-stamp" aria-hidden="true">FAIT AVEC<br />INTENTION<span>✳</span></div>
    </section>
  )
}
