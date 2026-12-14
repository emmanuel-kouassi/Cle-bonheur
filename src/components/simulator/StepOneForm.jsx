import { useState } from 'react'
import { communes, propertyTypes, estimationConfig } from '../../data/estimationConfig.js'

const bedroomOptions = [['0', 'Studio'], ['1', '1 chambre'], ['2', '2 chambres'], ['3', '3 chambres'], ['4', '4 chambres'], ['5', '5 chambres et +']]

export default function StepOneForm({ form, setForm, onSubmit }) {
  const [tried, setTried] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const toggle = (id) => setForm({ ...form, amenities: form.amenities.includes(id) ? form.amenities.filter(x => x !== id) : [...form.amenities, id] })

  const errors = {}
  if (!form.location) errors.location = 'Choisissez une commune.'
  if (!form.type) errors.type = 'Choisissez un type de bien.'
  if (!(Number(form.surface) > 0)) errors.surface = 'Indiquez la surface.'
  if (!(Number(form.capacity) > 0)) errors.capacity = 'Indiquez au moins 1 voyageur.'
  const err = (k) => tried && errors[k] && <small className="error">{errors[k]}</small>
  const bad = (k) => tried && !!errors[k]

  const submit = (e) => { e.preventDefault(); setTried(true); if (!Object.keys(errors).length) onSubmit() }
  let n = 0
  const d = () => ({ '--i': n++ })

  return (
    <form onSubmit={submit} noValidate>
      <h3 className="step-label">Etape 1 - Informations</h3>

      <p className="group-title f" style={d()}>Localisation <span aria-hidden="true">📍</span></p>
      <label className="f" style={d()}><span className="lbl">Commune / Quartier du bien</span>
        <select value={form.location} onChange={set('location')} aria-invalid={bad('location')}>
          <option value="">Sélectionnez une commune</option>
          {communes.map(c => <option key={c}>{c}</option>)}
        </select>{err('location')}
      </label>

      <p className="group-title f" style={d()}>Caractéristiques <span aria-hidden="true">🏡</span></p>
      <label className="f" style={d()}><span className="lbl">Type de bien</span>
        <select value={form.type} onChange={set('type')} aria-invalid={bad('type')}>
          <option value="">Sélectionnez le type</option>
          {propertyTypes.map(t => <option key={t}>{t}</option>)}
        </select>{err('type')}
      </label>

      <div className="grid-2">
        <label className="f" style={d()}><span className="lbl">Surface (m²)</span>
          <input type="number" min="1" inputMode="numeric" placeholder="Ex : 93" value={form.surface} onChange={set('surface')} aria-invalid={bad('surface')} />{err('surface')}
        </label>
        <label className="f" style={d()}><span className="lbl">Voyageurs maximum <span aria-hidden="true">👫</span></span>
          <input type="number" min="1" inputMode="numeric" placeholder="Ex : 5" value={form.capacity} onChange={set('capacity')} aria-invalid={bad('capacity')} />{err('capacity')}
        </label>
        <label className="f" style={d()}><span className="lbl">Chambres <span aria-hidden="true">🛏️</span></span>
          <select value={form.bedrooms} onChange={set('bedrooms')}>{bedroomOptions.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        </label>
        <label className="f" style={d()}><span className="lbl">Salles de bain</span>
          <input type="number" min="1" inputMode="numeric" value={form.bathrooms} onChange={set('bathrooms')} />
        </label>
      </div>

      <fieldset className="f" style={d()}>
        <legend className="group-title">Équipements (optionnel) <span aria-hidden="true">🌲</span></legend>
        <div className="pills">
          {estimationConfig.amenities.map(a => (
            <button type="button" key={a.id} className={`pill${form.amenities.includes(a.id) ? ' active' : ''}`} aria-pressed={form.amenities.includes(a.id)} onClick={() => toggle(a.id)}>{a.label}</button>
          ))}
        </div>
      </fieldset>

      <button type="submit" className="btn btn-primary btn-wide f" style={d()}>Estimez mes revenus <span className="arrow">→</span></button>
    </form>
  )
}
