import { Link } from 'react-router-dom'

// variant: 'primary' (doré plein) | 'secondary' (contour doré). `to` => lien, sinon <button>.
export default function Button({ to, variant = 'primary', children, ...props }) {
  const cls = `btn btn-${variant}`
  return to ? <Link to={to} className={cls} {...props}>{children}</Link> : <button className={cls} {...props}>{children}</button>
}
