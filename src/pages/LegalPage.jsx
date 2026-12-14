import { useEffect, useState } from 'react'
import Reveal from '../components/ui/Reveal.jsx'
import { legal as L } from '../data/legalData.js'

const sections = [
  ['editeur', 'Éditeur du site'], ['hebergeur', 'Hébergeur'], ['propriete', 'Propriété intellectuelle'],
  ['donnees', 'Données personnelles'], ['services', 'Cookies et services tiers'], ['estimations', 'Estimations'], ['droit', 'Droit applicable'],
]

function Rows({ rows }) {
  const shown = rows.filter(([, v]) => v)
  return <dl className="legal-dl">{shown.map(([k, v]) => <div key={k} style={{ display: 'contents' }}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
}

export default function LegalPage() {
  const p = L.publisher
  const [active, setActive] = useState('editeur')

  // Surligne la rubrique visible dans le sommaire
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-30% 0px -60% 0px' })
    sections.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])

  const missing = [
    !(p.companyName || p.ownerName) && 'nom ou dénomination de l’éditeur', !p.address && 'adresse', !p.phone && 'téléphone',
    !L.publicationDirector && 'directeur de la publication', !(p.siret || p.siretPending) && 'SIRET',
  ].filter(Boolean)

  return (
    <>
      <section className="faq-head">
        <div className="container">
          <h1 className="faq-title" aria-label="Mentions légales">{'Mentions légales'.split(' ').map((w, i) => <span key={i}><span className="w" aria-hidden="true" style={{ '--i': i * 3 }}>{w}</span>{' '}</span>)}</h1>
          <span className="faq-bar" aria-hidden="true" />
          <p>Dernière mise à jour : {L.updatedAt}</p>
        </div>
      </section>

      <section className="section legal">
        <div className="container legal-body">
          <nav className="legal-toc" aria-label="Sommaire">
            {sections.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>{label}</a>)}
          </nav>

          <div>
            {import.meta.env.DEV && missing.length > 0 && (
              <div className="legal-warn" role="note"><strong>À compléter (visible seulement en développement) :</strong> {missing.join(', ')}. A completer dans <code>src/data/legalData.js</code>.</div>
            )}

            <Reveal id="editeur" className="legal-card">
              <h2><span className="n">1</span>Éditeur du site</h2>
              <p>Le site <strong>{L.brand}</strong> est édité par :</p>
              <Rows rows={[
                ['Nom / dénomination', p.companyName], ['Représentant', p.ownerName], ['Statut juridique', p.status],
                ['Adresse', p.address], ['Téléphone', p.phone], ['E-mail', p.email && <a href={`mailto:${p.email}`}>{p.email}</a>],
                ['SIRET', p.siret || (p.siretPending ? 'en cours d’immatriculation' : '')],
                ['TVA intracommunautaire', p.vat], ['RCS', p.rcs], ['Capital social', p.capital],
                ['Directeur de la publication', L.publicationDirector],
              ]} />
              {L.designCredit && <p style={{ marginTop: '1rem' }}>{L.designCredit}</p>}
            </Reveal>

            <Reveal id="hebergeur" className="legal-card" delay={80}>
              <h2><span className="n">2</span>Hébergeur</h2>
              <p>Le site est hébergé par :</p>
              <Rows rows={[['Société', L.host.name], ['Adresse', L.host.address], ['Téléphone', L.host.phone], ['Site web', <a href={L.host.website} target="_blank" rel="noopener noreferrer">{L.host.website}</a>]]} />
            </Reveal>

            <Reveal id="propriete" className="legal-card" delay={80}>
              <h2><span className="n">3</span>Propriété intellectuelle</h2>
              <p>L’ensemble des éléments du site (textes, images, illustrations, logo, graphismes, structure) est la propriété de {L.brand} ou fait l’objet d’une autorisation d’utilisation. Toute reproduction, représentation ou réutilisation, totale ou partielle, sans autorisation écrite préalable est interdite.</p>
              <p>Fond de carte : © contributeurs <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>.</p>
            </Reveal>

            <Reveal id="donnees" className="legal-card" delay={80}>
              <h2><span className="n">4</span>Données personnelles</h2>
              <p><strong>Responsable du traitement :</strong> {p.companyName || p.ownerName || L.brand}, joignable à <a href={`mailto:${p.email}`}>{p.email}</a>.</p>
              <p><strong>Données collectées :</strong> via le formulaire de contact, votre nom, votre adresse e-mail, l’adresse ou la commune du bien, et, si vous les renseignez, votre téléphone et votre message.</p>
              <p><strong>Finalité :</strong> répondre à vos demandes de contact et d’information et vous présenter nos services, à votre demande.</p>
              <p><strong>Simulateur d’estimation :</strong> les informations saisies sont traitées uniquement dans votre navigateur. Elles ne sont ni enregistrées ni transmises, sauf si vous les envoyez vous-même via le formulaire de contact.</p>
              <p><strong>Destinataires :</strong> l’équipe {L.brand} et le prestataire technique qui achemine les formulaires (Web3Forms). Certains prestataires peuvent être situés hors de l’Union européenne, notamment aux États-Unis.</p>
              <p><strong>Durée de conservation :</strong> {L.retention} à compter du dernier échange.</p>
              <p><strong>Vos droits :</strong> accès, rectification, effacement, limitation, opposition et portabilité de vos données, en écrivant à <a href={`mailto:${p.email}`}>{p.email}</a>. Vous pouvez aussi introduire une réclamation auprès de la <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">CNIL</a>.</p>
            </Reveal>

            <Reveal id="services" className="legal-card" delay={80}>
              <h2><span className="n">5</span>Cookies et services tiers</h2>
              <p>Le site n’utilise ni cookie publicitaire ni outil de mesure d’audience. Pour fonctionner, il fait appel à des services qui reçoivent votre adresse IP lorsque la page s’affiche :</p>
              <ul>
                <li>l’hébergeur Vercel ;</li>
                <li>OpenStreetMap, pour le fond de carte ;</li>
                <li>geo.api.gouv.fr, pour le contour de la commune sur la carte ;</li>
                <li>Google Fonts, pour la police de caractères.</li>
              </ul>
            </Reveal>

            <Reveal id="estimations" className="legal-card" delay={80}>
              <h2><span className="n">6</span>Estimations</h2>
              <p>Les estimations du simulateur sont fournies à titre purement indicatif. Elles ne constituent ni un engagement ni une garantie de revenus : les résultats réels dépendent de nombreux facteurs (saisonnalité, concurrence, état du bien, tarifs pratiqués…).</p>
            </Reveal>

            <Reveal id="droit" className="legal-card" delay={80}>
              <h2><span className="n">7</span>Droit applicable</h2>
              <p>Les présentes mentions sont soumises au droit français. En cas de litige, les tribunaux français sont compétents.</p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
