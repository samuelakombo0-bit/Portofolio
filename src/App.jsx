import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Cursor from './components/Cursor.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Projects from './components/Projects.jsx'
import { useTheme } from './hooks/useTheme.js'

export default function App() {
  const [theme, toggleTheme] = useTheme()

  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="contenu">
        <Hero theme={theme} />
        <Marquee words={['Créer', 'Apprendre', 'Recommencer']} />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <Cursor />
    </>
  )
}
