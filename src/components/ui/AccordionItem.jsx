export default function AccordionItem({ question, answer, open, onToggle, id }) {
  return (
    <div className={`acc-item${open ? ' open' : ''}`}>
      <h3>
        <button className="acc-q" aria-expanded={open} aria-controls={`acc-${id}`} onClick={onToggle}>
          <span className="acc-icon" aria-hidden="true" />
          <span className="acc-text">{question}</span>
        </button>
      </h3>
      <div className="acc-panel" id={`acc-${id}`} role="region"><div><p>{answer}</p></div></div>
    </div>
  )
}
