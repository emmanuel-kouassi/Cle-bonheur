import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><Logo /><p>Conciergerie de location courte durée.</p></div>
        <nav aria-label="Navigation rapide">
          <Link to="/">Accueil</Link><Link to="/services">Services</Link><Link to="/faq">F.A.Q</Link><Link to="/contact">Contact</Link>
        </nav>
        <div><strong>Zone d'intervention</strong><p>Rosny-sous-Bois et alentours (Île-de-France)</p></div>
      </div>
      <div className="container footer-legal">
        © {new Date().getFullYear()} Clé &amp; Bonheur — Mentions légales : à faire (voir avec pegguy) (éditeur, hébergeur, SIRET).
      </div>
    </footer>
  )
}
