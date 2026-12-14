import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

// Gère le scroll à chaque navigation (haut de page ou ancre #estimation) + bouton flottant.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (hash) setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 50)
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button className={`to-top${visible ? ' show' : ''}`} aria-label="Retour en haut" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 16V4m0 0L4 10m6-6 6 6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  )
}
