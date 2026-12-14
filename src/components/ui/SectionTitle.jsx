// Titre de section avec ponctuation expressive dorée et inclinée.
export default function SectionTitle({ children, punct = '', sub, as: Tag = 'h2', align = 'center' }) {
  return (
    <div className="section-title" style={{ textAlign: align }}>
      <Tag>{children}{punct && <span className="punct">{punct}</span>}</Tag>
      {sub && <p>{sub}</p>}
    </div>
  )
}
