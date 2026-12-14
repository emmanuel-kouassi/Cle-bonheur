// Tous les paramètres du simulateur sont ici : modifiables sans toucher aux composants.
export const communes = ['Rosny-sous-Bois', 'Montreuil', 'Bondy', 'Noisy-le-Sec', 'Fontenay-sous-Bois', 'Neuilly-Plaisance', 'Le Raincy', 'Autre commune']
export const propertyTypes = ['Studio', 'T2', 'T3', 'Maison']

export const estimationConfig = {
  // Tarif de base par nuitée (€) : commune -> type de bien
  baseRates: {
    'Rosny-sous-Bois':    { Studio: 55, T2: 70, T3: 90,  Maison: 120 },
    'Montreuil':          { Studio: 62, T2: 80, T3: 100, Maison: 135 },
    'Bondy':              { Studio: 50, T2: 65, T3: 85,  Maison: 110 },
    'Noisy-le-Sec':       { Studio: 50, T2: 65, T3: 85,  Maison: 110 },
    'Fontenay-sous-Bois': { Studio: 60, T2: 78, T3: 98,  Maison: 130 },
    'Neuilly-Plaisance':  { Studio: 55, T2: 70, T3: 90,  Maison: 120 },
    'Le Raincy':          { Studio: 58, T2: 75, T3: 95,  Maison: 125 },
  },
  fallbackRates: { Studio: 50, T2: 65, T3: 85, Maison: 110 }, // commune non listée
  baseSurface: 25,          // m² inclus dans le tarif de base
  perExtraSquareMeter: 0.4, // € / nuit par m² au-delà
  includedGuests: 2,
  perExtraGuest: 6,         // € / nuit par voyageur au-delà
  perExtraBedroom: 8,       // € / nuit par chambre au-delà de la première
  perExtraBathroom: 4,      // € / nuit par salle de bain au-delà de la première
  amenities: [
    { id: 'balcon',   label: 'Balcon',               bonusPercent: 5 },
    { id: 'parking',  label: 'Parking',              bonusPercent: 6 },
    { id: 'jardin',   label: 'Jardin',               bonusPercent: 7 },
    { id: 'terrasse', label: 'Terrasse',             bonusPercent: 6 },
    { id: 'renove',   label: 'Récemment rénové',     bonusPercent: 5 },
    { id: 'deco',     label: 'Décoration originale', bonusPercent: 4 },
  ],
  nightsPerMonth: 30,
  occupancy: { min: 0.65, max: 0.85 },
  platformCommission: 0.15,  // Airbnb / plateforme
  conciergeCommission: 0.20, // Clé & Bonheur
  rounding: 10,              // arrondi des montants affichés (€)
}
