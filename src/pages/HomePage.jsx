import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import SectionTitle from '../components/ui/SectionTitle.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Tilt from '../components/ui/Tilt.jsx'
import ValueVisual from '../components/ui/ValueVisual.jsx'
import EstimatorCard from '../components/simulator/EstimatorCard.jsx'
import RosnyMap from '../components/simulator/RosnyMap.jsx'
import { homeValues } from '../data/servicesData.js'

// [mot, doré ?] — chaque mot apparaît l'un après l'autre
const title = [['Gardez', 0], ["l'esprit", 0], ['libre,', 1], ['nous', 0], ['prenons', 0], ['soins', 1], ['de', 0], ['vos', 0], ['voyageurs.', 0]]
const sparks = [
  { left: '8%', top: '62%', size: 90, t: '9s', dl: '0s' }, { left: '30%', top: '25%', size: 60, t: '11s', dl: '1s' },
  { left: '52%', top: '70%', size: 110, t: '10s', dl: '2s' }, { left: '72%', top: '18%', size: 80, t: '12s', dl: '.5s' },
  { left: '88%', top: '55%', size: 100, t: '9.5s', dl: '3s' }, { left: '18%', top: '85%', size: 70, t: '13s', dl: '1.5s' },
]

export default function HomePage() {
  const hero = useRef(null)
  const scrollToSim = () => document.querySelector('#estimation')?.scrollIntoView({ behavior: 'smooth' })

  // Effet parallaxe : la photo défile plus lentement que la page
  useEffect(() => {
    let raf
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => hero.current?.style.setProperty('--py', `${window.scrollY * 0.25}px`)) }
    window.addEventListener('scroll', on, { passive: true })
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
      <section className="hero hero-home" ref={hero}>
        <div className="hero-parallax"><div className="hero-bg" aria-hidden="true" /></div>
        {sparks.map((s, i) => <span key={i} className="spark" aria-hidden="true" style={{ left: s.left, top: s.top, width: s.size, height: s.size, '--t': s.t, '--dl': s.dl }} />)}
        <div className="container hero-content">
          <h1>{title.map(([word, gold], i) => <span key={i}><span className={`w${gold ? ' gold' : ''}`} style={{ '--i': i }}>{word}</span>{' '}</span>)}</h1>
          <p className="rise" style={{ '--d': '1000ms' }}>
            La conciergerie <em>Clé &amp; Bonheur</em> gère votre location de A à Z afin de vous permettre de gagner du temps tout en optimisant la rentabilité de votre logement que vous soyez situé à Rosny-sous-Bois ou dans les alentours.
          </p>
          <div className="actions rise" style={{ '--d': '1250ms' }}>
            <Button onClick={scrollToSim}>Estimations</Button>
            <Button to="/contact">Contactez-nous</Button>
          </div>
        </div>
        <button className="scroll-hint" aria-label="Aller au simulateur" onClick={scrollToSim} />
      </section>

      <EstimatorCard />

      <section className="section alt why">
        <span className="blob b1" aria-hidden="true" /><span className="blob b2" aria-hidden="true" />
        <div className="container">
          <Reveal><SectionTitle punct="?" sub="En faisant appel à nous, nous vous permettrons de gagner du temps au quotidien, nous coordonnons pour votre compte :">Pourquoi faire appel à une conciergerie</SectionTitle></Reveal>
          <div className="grid-3">
            {homeValues.map((v, i) => (
              <Reveal key={v.title} delay={i * 160}>
                <Tilt><article className="value">
                  <h3>{v.title}</h3>
                  <ValueVisual index={i} />
                  <p>{v.text}</p>
                  <Link to="/services" className="more">En savoir plus →</Link>
                </article></Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="where">
        <Reveal from="left" className="where-map"><RosnyMap /></Reveal>
        <Reveal from="right" delay={200} className="where-text">
          <SectionTitle punct="?" align="left">Où intervenons-nous</SectionTitle>
          <p>La conciergerie <strong className="gold">Clé &amp; Bonheur</strong> intervient à Rosny-sous-Bois et dans les communes voisines pour vous accompagner dans la gestion de votre logement. Nous mettons notre expertise et notre savoir-faire à votre service afin de vous proposer un accompagnement personnalisé, des prestations de qualité et une gestion en toute sérénité. Notre <span className="hl">objectif</span> : vous simplifier le quotidien tout en prenant soin de votre <span className="hl" style={{ '--d': '.9s' }}>bien</span> et de vos <span className="hl" style={{ '--d': '1.2s' }}>voyageurs</span>.</p>
        </Reveal>
      </section>
    </>
  )
}
