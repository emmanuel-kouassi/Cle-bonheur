import { useEffect, useRef } from 'react'
import Button from '../components/ui/Button.jsx'
import SectionTitle from '../components/ui/SectionTitle.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import ServiceVisual from '../components/ui/ServiceVisual.jsx'
import { heroHighlights, services, servicesIntro } from '../data/servicesData.js'

const title = [['Une', 0], ['conciergerie', 0], ['complète', 0], ['à', 0], ['votre', 1], ['service', 0]]

export default function ServicesPage() {
  const hero = useRef(null)
  // Parallaxe : la photo défile plus lentement que la page
  useEffect(() => {
    let raf
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => hero.current?.style.setProperty('--py', `${window.scrollY * 0.25}px`)) }
    window.addEventListener('scroll', on, { passive: true })
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
      <section className="hero hero-services" ref={hero}>
        <div className="hero-parallax"><div className="hero-bg services-bg" aria-hidden="true" /></div>
        <div className="container hero-content">
          <h1>{title.map(([word, gold], i) => <span key={i}><span className={`w${gold ? ' gold' : ''}`} style={{ '--i': i }}>{word}</span>{' '}</span>)}</h1>
          <p>Découvrez nos services d'accompagnement personnalisés, conçus pour rentabiliser au mieux votre bien.</p>
        </div>
        <div className="container highlights">
          {heroHighlights.map(h => (
            <div key={h.title} className="highlight"><span className="hl-icon" aria-hidden="true">{h.icon}</span><strong>{h.title}</strong><span>{h.text}</span></div>
          ))}
        </div>
      </section>

      <section className="section services-list">
        <div className="container">
          <Reveal><SectionTitle punct="!" sub={servicesIntro}>Gagnez de l'argent</SectionTitle></Reveal>
          {services.map((s, i) => (
            <article key={s.title} id={s.id} className={`service-row${i % 2 ? ' reverse' : ''}`} data-n={String(i + 1).padStart(2, '0')}>
              <Reveal from={i % 2 ? 'right' : 'left'} className="svc-media"><ServiceVisual index={i} image={s.image} title={s.title} /></Reveal>
              <Reveal from={i % 2 ? 'left' : 'right'} delay={150} className="svc-text">
                <h3>{s.title}</h3>
                <p className="lead">{s.lead}</p>
                {s.paragraphs.map((p, k) => <p key={k}>{p}</p>)}
              </Reveal>
            </article>
          ))}
          <Reveal className="cta-wrap"><Button to="/#estimation">Estimations</Button></Reveal>
        </div>
      </section>
    </>
  )
}
