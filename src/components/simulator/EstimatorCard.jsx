import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StepOneForm from './StepOneForm.jsx'
import StepTwoResult from './StepTwoResult.jsx'
import SectionTitle from '../ui/SectionTitle.jsx'
import { calculateEstimate, formatRange } from '../../utils/calculateEstimate.js'

const initial = { location: '', type: '', surface: '', bedrooms: '0', bathrooms: '1', capacity: '', amenities: [] }

export default function EstimatorCard() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(initial)
  const [result, setResult] = useState(null)
  const navigate = useNavigate()

  const estimate = () => {
    setResult(calculateEstimate({ ...form, surface: +form.surface, bedrooms: +form.bedrooms, bathrooms: +form.bathrooms, capacity: +form.capacity }))
    setStep(2)
  }
  const contact = () => navigate('/contact', {
    state: {
      property: `${form.type}, ${form.surface} m² — ${form.location}`,
      message: `Bonjour, je souhaite en savoir plus. Estimation obtenue : revenu net ${formatRange(result.net)} / mois (${form.type}, ${form.surface} m², ${+form.bedrooms || 'studio'} chambre(s), ${form.bathrooms} salle(s) de bain, ${form.capacity} voyageurs, ${form.location}).`,
    },
  })

  return (
    <section className="section" id="estimation">
      <div className="container">
        <SectionTitle punct="?" sub="Estimez vos revenus Airbnb en quelques minutes">Combien peut rapporter votre bien</SectionTitle>
        <div className="card estimator">
          <div key={step} className="step-anim">
            {step === 1
              ? <StepOneForm form={form} setForm={setForm} onSubmit={estimate} />
              : <StepTwoResult result={result} onBack={() => setStep(1)} onContact={contact} />}
          </div>
        </div>
      </div>
    </section>
  )
}
