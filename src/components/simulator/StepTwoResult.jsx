import { useEffect, useMemo, useState } from 'react'
import { estimationConfig as c } from '../../data/estimationConfig.js'
import { formatRange, formatEuro } from '../../utils/calculateEstimate.js'
import Button from '../ui/Button.jsx'

// Compte de 0 à la valeur cible (désactivé si l'utilisateur réduit les animations)
function useCountUp(target, ms = 1100) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setV(target)
    let raf; const t0 = performance.now()
    const tick = (t) => { const p = Math.min(1, (t - t0) / ms); setV(Math.round(target * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, ms])
  return v
}

// Pluie de confettis dorés à l'affichage du résultat
function Confetti() {
  const items = useMemo(() => Array.from({ length: 34 }, (_, i) => ({ x: (Math.random() - 0.5) * 420, r: Math.random() * 360, d: Math.random() * 0.3, c: i % 3, s: 6 + Math.random() * 6 })), [])
  return <div className="confetti" aria-hidden="true">{items.map((p, i) => <i key={i} className={`c${p.c}`} style={{ '--x': `${p.x}px`, '--r': `${p.r}deg`, '--d': `${p.d}s`, width: p.s, height: p.s * 1.6 }} />)}</div>
}

export default function StepTwoResult({ result, onBack, onContact }) {
  const min = useCountUp(result.net.min), max = useCountUp(result.net.max)
  const pct = (v) => `${Math.round(v * 100)} %`
  return (
    <div>
      <Confetti />
      <h3 className="step-label">Etape 2 - Estimation</h3>
      <div className="center">
        <p className="muted">Revenu net mensuel estimé pour le propriétaire</p>
        <p className="big-range">{formatEuro(min)} - {formatEuro(max)} €</p>
      </div>
      <div className="detail-box">
        <h3>Détail du calcul</h3>
        <dl>
          <div><dt>Revenu brut estimé</dt><dd>{formatRange(result.gross)}</dd></div>
          <div><dt>- Commission Airbnb / Plateforme ({pct(c.platformCommission)})</dt><dd>- {formatRange(result.platform)}</dd></div>
          <div><dt>- Commission Clé &amp; Bonheur ({pct(c.conciergeCommission)})</dt><dd>- {formatRange(result.concierge)}</dd></div>
          <div className="total"><dt>= Revenu net propriétaire</dt><dd>{formatRange(result.net)}</dd></div>
        </dl>
        <small className="muted">Estimation indicative basée sur un taux d'occupation de {pct(c.occupancy.min)} à {pct(c.occupancy.max)} (≈ {result.nightly} € / nuit).</small>
      </div>
      <div className="actions">
        <Button onClick={onContact}>Contactez-nous →</Button>
        <Button variant="secondary" onClick={onBack}>↺ Recalculer</Button>
      </div>
    </div>
  )
}
