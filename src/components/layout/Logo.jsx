import { useState } from 'react'
import logoImg from '../../assets/Cle&bonheur.png'

export default function Logo() {
  const [missing, setMissing] = useState(false)

  if (!missing) {
    return (
      <span className="logo">
        <img
          src={logoImg}
          alt="Clé & Bonheur"
          onError={() => setMissing(true)}
        />
        <span>Clé <i>&amp;</i>Bonheur</span>
      </span>
    )
  }

  return (
    <span className="logo">
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <path d="M4 16 17 5l13 11v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V16Z" stroke="#E59E00" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="14" cy="19" r="3" stroke="#E59E00" strokeWidth="2.2" />
        <path d="M17 19h8m-3 0v3m-3-3v2" stroke="#E59E00" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span>Clé <i>&amp;</i> Bonheur</span>
    </span>
  )
}
