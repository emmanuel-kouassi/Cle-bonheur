import { useMemo } from 'react'

// Pluie de confettis dorés (à placer dans un parent en position: relative)
export default function Confetti() {
  const items = useMemo(() => Array.from({ length: 34 }, (_, i) => ({ x: (Math.random() - 0.5) * 420, r: Math.random() * 360, d: Math.random() * 0.3, c: i % 3, s: 6 + Math.random() * 6 })), [])
  return <div className="confetti" aria-hidden="true">{items.map((p, i) => <i key={i} className={`c${p.c}`} style={{ '--x': `${p.x}px`, '--r': `${p.r}deg`, '--d': `${p.d}s`, width: p.s, height: p.s * 1.6 }} />)}</div>
}
