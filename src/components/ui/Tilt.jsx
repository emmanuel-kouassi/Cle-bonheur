import { useRef } from 'react'

// Incline légèrement son contenu en suivant la souris (effet 3D).
export default function Tilt({ children, max = 8, className = '' }) {
  const ref = useRef(null)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.transform = `perspective(800px) rotateY(${x * max}deg) rotateX(${-y * max}deg) translateY(-6px)`
  }
  return <div ref={ref} className={`tilt ${className}`} onMouseMove={move} onMouseLeave={() => (ref.current.style.transform = '')}>{children}</div>
}
