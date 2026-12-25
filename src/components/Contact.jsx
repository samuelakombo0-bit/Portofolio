import { useState } from 'react'
import { profile } from '../data/profile.js'
import { magnetic } from '../hooks/device.js'
import Reveal from './Reveal.jsx'

const MESSAGES = {
  idle: '',
  sending: '',
  success: 'Merci ! Ton message est bien parti.',
  error: 'L’envoi a échoué. Réessaie, ou écris-moi directement par e-mail.',
}

function ContactForm() {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    try {
      const response = await fetch(profile.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (!response.ok) throw new Error(`Formspree : ${response.status}`)
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="contact-name">Ton nom</label>
      <input id="contact-name" type="text" name="nom" placeholder="Comment tu t’appelles ?" autoComplete="name" required />
      <label htmlFor="contact-email">Ton adresse e-mail</label>
      <input id="contact-email" type="email" name="email" placeholder="toi@exemple.com" autoComplete="email" required />
      <label htmlFor="contact-message">Ton message</label>
      <textarea id="contact-message" name="message" rows="4" placeholder="Parle-moi de ton idée…" required />
      <input type="hidden" name="_subject" value="Nouveau message depuis le portfolio de Samuel" />
      <button className="btn btn-submit" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Envoi en cours…' : <>Envoyer le message <span aria-hidden="true">↗</span></>}
      </button>
      <p className="form-status" role="status" data-status={status}>{MESSAGES[status]}</p>
    </form>
  )
}

export default function Contact() {
  return (
    <section className="contact section-wrap" id="contact" aria-labelledby="contact-title">
      <Reveal className="contact-card">
        <div className="contact-decoration" aria-hidden="true"><span>✳</span></div>
        <div className="contact-copy">
          <div className="section-kicker"><span>03</span> ON FAIT QUOI ENSUITE ?</div>
          <h2 className="section-title" id="contact-title">
            Tu as une idée ?<br /><span className="contact-highlight">J’aimerais l’entendre.</span>
          </h2>
          <p>Un projet, une question ou juste envie d’échanger ? Écris-moi, je te répondrai avec plaisir.</p>
          <a className="btn btn-dark" href={`mailto:${profile.email}`} {...magnetic}>
            {profile.email} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <ContactForm />
      </Reveal>
    </section>
  )
}
