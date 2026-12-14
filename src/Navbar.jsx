import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import SectionTitle from '../components/ui/SectionTitle.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import EstimatorCard from '../components/simulator/EstimatorCard.jsx'
import { homeValues } from '../data/servicesData.js'
import { communes } from '../data/estimationConfig.js'

// [mot, doré ?] — chaque mot apparaît l'un après l'autre
const title = [['Gardez', 0], ["l'esprit", 0], ['libre,', 1], ['nous', 0], ['prenons', 0], ['soins', 1], ['de', 0], ['vos', 0], ['voyageurs.', 0]]
const sparks = [
  { left: '8%', top: '62%', size: 90, t: '9s', dl: '0s' }, { left: '30%', top: '25%', size: 60, t: '11s', dl: '1s' },
  { left: '52%', top: '70%', size: 110, t: '10s', dl: '2s' }, { left: '72%', top: '18%', size: 80, t: '12s', dl: '.5s' },
  { left: '88%', top: '55%', size: 100, t: '9.5s', dl: '3s' }, { left: '18%', top: '85%', size: 70, t: '13s', dl: '1.5s' },
]

export default function HomePage() {
  const scrollToSim = () => document.querySelector('#estimation')?.scrollIntoView({ behavior: 'smooth' })
  return (
    <>
      <section className="hero hero-home">
        <div className="hero-bg" aria-hidden="true" />
        {sparks.map((s, i) => <span key={i} className="spark" aria-hidden="true" style={{ left: s.left, top: s.top, width: s.size, height: s.size, '--t': s.t, '--dl': s.dl }} />)}
        <div className="container hero-content">
          <h1>
            {title.map(([word, gold], i) => <span key={i}><span className={`w${gold ? ' gold' : ''}`} style={{ '--i': i }}>{word}</span>{' '}</span>)}
          </h1>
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

      <Reveal><EstimatorCard /></Reveal>

      <section className="section alt">
        <div className="container">
          <Reveal><SectionTitle punct="?">Pourquoi faire appel à une conciergerie</SectionTitle></Reveal>
          <div className="grid-3">
            {homeValues.map((v, i) => (
              <Reveal key={v.title} delay={i * 150}>
                <article className="value">
                  <span className="value-icon" aria-hidden="true">{v.icon}</span>
                  <h3>{v.title}</h3><p>{v.text}</p>
                  <Link to="/services" className="more">En savoir plus →</Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal from="left">
            <iframe title="Carte de la zone d'intervention" className="map" loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=2.40%2C48.82%2C2.58%2C48.92&layer=mapnik&marker=48.8706%2C2.4846" />
          </Reveal>
          <Reveal from="right" delay={150}>
            <SectionTitle punct="?" align="left">Où intervenons-nous</SectionTitle>
            <p>Nous sommes basés à Rosny-sous-Bois et nous occupons des logements dans les communes voisines :</p>
            <p><strong>{communes.filter(c => c !== 'Rosny-sous-Bois').join(', ')}.</strong></p>
            <p>Votre bien est un peu plus loin ? Contactez-nous, nous étudions chaque demande.</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
