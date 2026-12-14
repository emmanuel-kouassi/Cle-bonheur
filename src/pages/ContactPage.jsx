import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import SectionTitle from '../components/ui/SectionTitle.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Confetti from '../components/ui/Confetti.jsx'
import { contactInfo, contactSubtitle, contactTagline } from '../data/contactData.js'

const KEY = import.meta.env.VITE_WEB3FORMS_KEY
const SHOWN_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || contactInfo.email
const EMAIL = import.meta.env.VITE_CONTACT_EMAIL || contactInfo.email || 'contact@cle-et-bonheur.fr'
const REQUIRED = ['name', 'email', 'property']

const cards = [
  { icon: '📍', title: "Zone d'intervention", text: 'Rosny-sous-Bois et alentours' },
  { icon: '⚡', title: 'Réponse rapide', text: 'Nous revenons vers vous très vite' },
  SHOWN_EMAIL && { icon: '✉️', title: 'E-mail', text: SHOWN_EMAIL },
  contactInfo.phone && { icon: '📞', title: 'Téléphone', text: contactInfo.phone },
].filter(Boolean)

export default function ContactPage() {
  const { state } = useLocation() // pré-remplissage depuis le simulateur
  const empty = { name: '', phone: '', email: '', property: state?.property ?? '', message: state?.message ?? '' }
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | mailto | error
  const [shake, setShake] = useState(false)

  const set = (k) => (e) => setValues({ ...values, [k]: e.target.value })
  const filled = REQUIRED.filter((k) => values[k].trim()).length

  const validate = () => {
    const e = {}
    if (!values.name.trim()) e.name = 'Indiquez votre nom.'
    if (!/^\S+@\S+\.\S+$/.test(values.email)) e.email = 'Indiquez une adresse e-mail valide.'
    if (!values.property.trim()) e.property = "Indiquez l'adresse ou la commune du bien."
    return e
  }

  const submit = async (ev) => {
    ev.preventDefault()
    const e = validate(); setErrors(e)
    if (Object.keys(e).length) { setShake(true); setTimeout(() => setShake(false), 500); return }
    const body = `Nom : ${values.name}\nTéléphone : ${values.phone}\nE-mail : ${values.email}\nBien : ${values.property}\n\n${values.message}`
    if (!KEY) { // repli sans service d'envoi : ouvre le client mail
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Demande via le site Clé & Bonheur')}&body=${encodeURIComponent(body)}`
      setStatus('mailto'); return
    }
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: KEY, subject: 'Demande via le site Clé & Bonheur', ...values }),
      })
      setStatus((await res.json()).success ? 'sent' : 'error')
    } catch { setStatus('error') }
  }

  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  let n = 0
  const d = () => ({ '--i': n++ })
  const field = (k, label, icon, props = {}) => (
    <label className={`ct-field f${errors[k] ? ' has-err' : ''}${shake && errors[k] ? ' shake' : ''}`} style={d()}>
      <span className="ct-label">{label} <i aria-hidden="true">{icon}</i></span>
      <input value={values[k]} onChange={set(k)} aria-invalid={!!errors[k]} {...props} />
      {errors[k] && <small className="error">{errors[k]}</small>}
    </label>
  )
  const done = status === 'sent' || status === 'mailto'

  return (
    <section className="ct">
      <Reveal from="left" className="ct-left">
        <aside className="ct-panel" onMouseMove={spot}>
          {/* Votre photo : public/images/contact.jpg (sinon un fond doré animé s'affiche) */}
          <div className="ct-bg" aria-hidden="true" />
          <span className="ct-ring r1" aria-hidden="true" /><span className="ct-ring r2" aria-hidden="true" />
          <div className="ct-top">
            <span className="ct-badge">Parlons de votre bien</span>
            <p className="ct-tagline">{contactTagline}</p>
          </div>
          <ul className="ct-cards">
            {cards.map((c, i) => (
              <li key={c.title} className="ct-card" style={{ '--i': i }}>
                <span className="ic" aria-hidden="true">{c.icon}</span>
                <div><strong>{c.title}</strong><span>{c.text}</span></div>
              </li>
            ))}
          </ul>
        </aside>
      </Reveal>

      <Reveal from="right" delay={150} className="ct-right">
        <SectionTitle as="h1" punct="?" sub={contactSubtitle}>Comment nous contactez</SectionTitle>
        {done ? (
          <div className="ct-done" role="status">
            <Confetti />
            <svg className="check" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" fill="none" stroke="#E59E00" strokeWidth="3" /><path fill="none" stroke="#E59E00" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" d="M14 27l8 8 16-18" /></svg>
            <h2>{status === 'mailto' ? 'Votre messagerie s’est ouverte' : 'Merci, votre message est bien parti !'}</h2>
            <p>{status === 'mailto' ? 'Il ne reste qu’à envoyer le message pré-rempli.' : 'Nous revenons vers vous très vite.'}</p>
            <button className="btn btn-secondary" onClick={() => { setStatus('idle'); setValues({ ...empty, property: '', message: '' }) }}>Envoyer un autre message</button>
          </div>
        ) : (
          <form className="ct-form" onSubmit={submit} noValidate>
            <div className="ct-row f" style={d()}>
              {field('name', 'Nom', '', { autoComplete: 'name', placeholder: 'Emmanuel KOUASSI' })}
              {field('phone', 'Téléphone', '', { type: 'tel', autoComplete: 'tel', placeholder: '+33 7 64 39 48 10' })}
            </div>
            {field('email', 'Adresse e-mail', '', { type: 'email', autoComplete: 'email', placeholder: 'adresse@gmail.com' })}
            {field('property', 'Adresse ou commune du bien', '', { placeholder: 'Pantin' })}
            <label className="ct-field f" style={d()}>
              <span className="ct-label">Message (facultatif)</span>
              <textarea rows="5" maxLength="600" placeholder="Votre message" value={values.message} onChange={set('message')} />
              <span className="ct-count">{values.message.length} / 600</span>
            </label>
            <div className="ct-progress f" style={d()} aria-hidden="true"><i style={{ '--p': `${(filled / REQUIRED.length) * 100}%` }} /></div>
            <p className="ct-hint f" style={d()} aria-live="polite">{filled === REQUIRED.length ? 'Tout est prêt ✨' : `Encore ${REQUIRED.length - filled} champ${REQUIRED.length - filled > 1 ? 's' : ''} obligatoire${REQUIRED.length - filled > 1 ? 's' : ''}`}</p>
            {status === 'error' && <p className="error" role="alert">L'envoi a échoué. Réessayez ou écrivez-nous à {EMAIL}.</p>}
            <button type="submit" className="btn btn-primary btn-send f" style={d()} disabled={status === 'sending'}>
              {status === 'sending' ? <span className="spinner" aria-label="Envoi en cours" /> : <>Envoyer un message <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" /></svg></>}
            </button>
          </form>
        )}
      </Reveal>
    </section>
  )
}
