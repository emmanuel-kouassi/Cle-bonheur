import { useEffect, useRef, useState } from 'react'

// Fait apparaître son contenu quand il entre dans l'écran. from: 'up' | 'left' | 'right'.
export default function Reveal({ children, delay = 0, from = 'up', className = '', ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setShown(true)
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect() } }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const dir = from === 'up' ? '' : ` from-${from}`
  return <div ref={ref} className={`reveal${dir}${shown ? ' in' : ''} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>{children}</div>
}
