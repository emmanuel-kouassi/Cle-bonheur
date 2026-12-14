import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'

const links = [['/', 'Accueil'], ['/services', 'Services'], ['/faq', 'F.A.Q'], ['/contact', 'Contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const bar = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(window.scrollY > 30)
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const overHero = (pathname === '/' || pathname === '/services') && !scrolled && !open
  return (
    <header className={`navbar${overHero ? ' on-hero' : ''}`}>
      <div className="container nav-inner">
        <Link to="/" aria-label="Clé & Bonheur — accueil" onClick={() => setOpen(false)}><Logo /></Link>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
        <nav className={`nav-links${open ? ' open' : ''}`}>
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
        </nav>
      </div>
      <div className="progress" ref={bar} aria-hidden="true" />
    </header>
  )
}
