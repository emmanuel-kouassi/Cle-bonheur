import { useState } from 'react'
import Button from '../components/ui/Button.jsx'
import AccordionItem from '../components/ui/AccordionItem.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { faqData, faqIntro, faqSubtitle } from '../data/faqData.js'

const qmarks = [
  { l: '5%', t: '8%', s: '7rem', d: '11s', dl: '0s' }, { l: '86%', t: '14%', s: '9rem', d: '13s', dl: '2s' },
  { l: '24%', t: '58%', s: '5rem', d: '10s', dl: '1s' }, { l: '70%', t: '62%', s: '6rem', d: '12s', dl: '3s' },
]

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0)
  return (
    <>
      <section className="faq-head">
        {qmarks.map((q, i) => <span key={i} className="qmark" aria-hidden="true" style={{ left: q.l, top: q.t, fontSize: q.s, '--t': q.d, '--dl': q.dl }}>?</span>)}
        <div className="container">
          <h1 className="faq-title" aria-label="F.A.Q">{'F.A.Q'.split('').map((ch, i) => <span key={i} className="w" aria-hidden="true" style={{ '--i': i }}>{ch}</span>)}</h1>
          <span className="faq-bar" aria-hidden="true" />
          <p>{faqSubtitle}</p>
        </div>
      </section>

      <section className="section faq-body">
        <div className="container faq-layout">
          <Reveal from="left" className="faq-left">
            <h2>Différentes <em>questions</em> récurrentes</h2>
            <p>{faqIntro}</p>
            <Button to="/contact">Prendre contact</Button>
          </Reveal>
          <div>
            {faqData.map((f, i) => (
              <Reveal key={f.q} from="right" delay={i * 110}>
                <AccordionItem id={i} question={f.q} answer={f.a} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
