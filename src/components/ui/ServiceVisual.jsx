import { useState } from 'react'

const EXTS = ['jpg', 'png', 'webp']

// Dessins de secours animés (affichés tant que vos images ne sont pas déposées dans public/images/)
const Doors = () => (
  <svg viewBox="0 0 380 200" className="art" role="img" aria-label="Arrivée et départ">
    {[['#b3261e', 0, '0s'], ['#2e6b24', 195, '-.8s']].map(([c, x, d]) => (
      <g key={c} transform={`translate(${x},0)`} stroke={c} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" fill="none">
        <path d="M18 14 L98 4 V172 L18 150 Z" /><path d="M18 14 H98" />
        <g className="walker" style={{ animationDelay: d }}>
          <circle cx="132" cy="52" r="13" fill={c} stroke="none" />
          <path strokeWidth="12" d="M130 76 v40 M130 84 l-22 24 M130 86 l22 20 M130 116 l-16 42 M130 116 l20 40" />
        </g>
      </g>
    ))}
  </svg>
)
const Heads = () => (
  <svg viewBox="0 0 260 230" className="art" role="img" aria-label="Communication avec les voyageurs">
    <g fill="#fff" stroke="#111" strokeWidth="6" strokeLinejoin="round">
      <path d="M20 224 V140 C20 100 50 82 85 90 C100 94 108 106 106 120 L124 140 L106 146 V162 C106 174 98 180 86 182 V224" />
      <path transform="translate(260,0) scale(-1,1)" d="M20 224 V140 C20 100 50 82 85 90 C100 94 108 106 106 120 L124 140 L106 146 V162 C106 174 98 180 86 182 V224" />
    </g>
    <g stroke="#111" strokeWidth="6" strokeLinejoin="round">
      <g className="bubble"><ellipse cx="156" cy="52" rx="64" ry="42" fill="#FFB81C" /><path d="M134 90 L120 116 L158 94z" fill="#FFB81C" /></g>
      <g className="bubble b2"><ellipse cx="82" cy="64" rx="38" ry="26" fill="#E59E00" /><path d="M62 86 L58 104 L84 90z" fill="#E59E00" /></g>
    </g>
    <g fill="#111">{[66, 82, 98].map((x, i) => <circle key={x} className="dot" style={{ animationDelay: `${i * 0.2}s` }} cx={x - 2} cy="64" r="4.5" />)}</g>
  </svg>
)

export default function ServiceVisual({ index, image, title }) {
  const [n, setN] = useState(0)
  const files = /\.(png|jpe?g|webp)$/i.test(image) ? [image] : EXTS.map((e) => `${image}.${e}`)
  if (n < files.length) {
    return <div className="wipe"><img className="svc-photo" src={files[n]} alt={title} loading="lazy" onError={() => setN(n + 1)} /></div>
  }
  return <div className="wipe">{index === 0 ? <Doors /> : index === 1 ? <Heads /> : <div className="svc-fallback"><span>{title}</span></div>}</div>
}
