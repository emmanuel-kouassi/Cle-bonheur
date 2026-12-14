import { estimationConfig as defaultConfig } from '../data/estimationConfig.js'

const roundTo = (n, step) => Math.round(n / step) * step

// Fonction pure et déterministe : mêmes entrées => mêmes sorties.
export function calculateEstimate(input, config = defaultConfig) {
  const { location, type, surface, bedrooms = 1, bathrooms = 1, capacity, amenities = [] } = input
  const c = config
  const base = (c.baseRates[location] ?? c.fallbackRates)[type] ?? c.fallbackRates.T2

  const bonusPct = c.amenities.filter(a => amenities.includes(a.id)).reduce((s, a) => s + a.bonusPercent, 0)
  const nightly =
    base * (1 + bonusPct / 100) +
    Math.max(0, surface - c.baseSurface) * c.perExtraSquareMeter +
    Math.max(0, capacity - c.includedGuests) * c.perExtraGuest +
    Math.max(0, bedrooms - 1) * c.perExtraBedroom +
    Math.max(0, bathrooms - 1) * (c.perExtraBathroom ?? 0)

  const range = (rate) => {
    const gross = nightly * c.nightsPerMonth * rate
    const platform = gross * c.platformCommission
    const concierge = gross * c.conciergeCommission
    const r = (v) => roundTo(v, c.rounding)
    return { gross: r(gross), platform: r(platform), concierge: r(concierge), net: r(gross - platform - concierge) }
  }
  const lo = range(c.occupancy.min)
  const hi = range(c.occupancy.max)
  const pick = (k) => ({ min: lo[k], max: hi[k] })
  return { nightly: Math.round(nightly), gross: pick('gross'), platform: pick('platform'), concierge: pick('concierge'), net: pick('net') }
}

export const formatEuro = (n) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(n).replace(/\u202f/g, ' ')
export const formatRange = (r) => `${formatEuro(r.min)} - ${formatEuro(r.max)} €`
