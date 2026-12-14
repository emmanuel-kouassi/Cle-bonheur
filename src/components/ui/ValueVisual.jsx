import { useState } from 'react'

// Illustration d'une carte « Pourquoi une conciergerie ? ».
// Vos propres images : public/images/value-1.png, value-2.png, value-3.png (sinon dessin de secours).
const art = [
  <svg viewBox="0 0 220 130" key="a"><rect x="30" y="8" width="62" height="114" rx="4" fill="#8a3b1c"/><rect x="38" y="16" width="46" height="98" fill="#a34a25"/><circle cx="61" cy="62" r="10" fill="#f2c7a0"/><rect x="51" y="74" width="20" height="34" rx="5" fill="#1fa37a"/><rect x="128" y="8" width="62" height="114" rx="4" fill="#8a3b1c"/><rect x="136" y="16" width="46" height="98" fill="#a34a25"/><circle cx="159" cy="62" r="10" fill="#c98f66"/><rect x="149" y="74" width="20" height="34" rx="5" fill="#3b4cca"/></svg>,
  <svg viewBox="0 0 220 130" key="b"><rect x="22" y="16" width="100" height="64" rx="16" fill="#E59E00"/><path d="M42 80v22l24-22z" fill="#E59E00"/><rect x="100" y="46" width="98" height="64" rx="16" fill="#111"/><path d="M170 110v18l-24-18z" fill="#111"/><g fill="#fff"><circle cx="54" cy="48" r="6"/><circle cx="72" cy="48" r="6"/><circle cx="90" cy="48" r="6"/><circle cx="130" cy="78" r="6"/><circle cx="149" cy="78" r="6"/><circle cx="168" cy="78" r="6"/></g></svg>,
  <svg viewBox="0 0 220 130" key="c"><path d="M52 66h86l-9 56H61z" fill="#2f6fdd"/><rect x="46" y="58" width="98" height="11" rx="5" fill="#1d4fa8"/><path d="M72 40c0-16 26-16 30 0l7 20H66z" fill="#ffd23f"/><rect x="150" y="38" width="28" height="70" rx="7" fill="#4cc3e8"/><rect x="156" y="22" width="14" height="18" rx="3" fill="#e5484d"/><path d="M156 22h32v8h-32z" fill="#e5484d"/></svg>,
]

export default function ValueVisual({ index }) {
  const [missing, setMissing] = useState(false)
  return (
    <div className="value-visual" aria-hidden="true">
      {missing ? art[index] : <img src={`/images/value-${index + 1}.png`} alt="" onError={() => setMissing(true)} />}
    </div>
  )
}
