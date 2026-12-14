// Textes modifiables. Images : déposer les fichiers dans public/images/ (jpg, png ou webp, sans changer le nom).
export const heroHighlights = [
  { icon: '🌿', title: 'Sérénité', text: 'Un seul interlocuteur pour tout le séjour.' },
  { icon: '⚡', title: 'Réactivité', text: 'Réponse rapide aux voyageurs.' },
  { icon: '✨', title: 'Qualité', text: 'Un logement propre et accueillant.' },
  { icon: '📈', title: 'Rentabilité', text: 'Une annonce pensée pour réserver.' },
]

export const homeValues = [
  { to: '/services#arrivees-departs', title: 'Arrivées et départs', text: "Notre équipe accueille vos voyageurs en votre nom : elle leur remet les clés à leur arrivée et réalise l'état des lieux à leur départ." },
  { to: '/services#communication', title: 'Communication avec les voyageurs', text: "Une assistance réactive et fiable : nous renseignons vos voyageurs sur le logement et le quartier, et résolvons sans délai les difficultés qu'ils pourraient rencontrer." },
  { to: '/services#menage-linge', title: 'Prise en charge du ménage et du linge', text: "Nous coordonnons le ménage et le linge après chaque séjour, afin que chaque voyageur trouve un logement impeccable." },
]

export const servicesIntro = "Libérez-vous du quotidien : nous coordonnons pour votre compte le check-in et le check-out, le ménage, le linge, les consommables et les échanges avec les voyageurs."

// image : chemin dans public/images/ (service-1 et service-2 = illustrations, extension libre)
export const services = [
  {
    id: 'arrivees-departs', title: 'Arrivées et départs', image: '/images/service-1',
    lead: 'Un accueil soigné et professionnel : une première impression irréprochable',
    paragraphs: [
      "Nous gérons l'ensemble des arrivées et des départs de vos voyageurs pour leur garantir une expérience fluide dès le premier contact. Accueil chaleureux, remise des informations essentielles, assistance personnalisée : chaque arrivée est préparée avec soin et chaque départ est simplifié, pour un séjour sans stress.",
      "En nous confiant cette étape décisive, vous offrez à vos hôtes un accueil impeccable et consolidez votre réputation grâce à des avis positifs qui durent.",
    ],
  },
  {
    id: 'communication', title: 'Communication avec les voyageurs', image: '/images/service-2',
    lead: 'Une communication fluide et réactive, 24h/24 et 7j/7',
    paragraphs: [
      "Notre conciergerie prend en charge, en votre nom, tous les échanges avec vos voyageurs Airbnb. De la première demande de réservation jusqu'au départ, nous garantissons des réponses rapides, professionnelles et disponibles en plusieurs langues. Nos équipes anticipent les besoins, répondent aux questions, gèrent les imprévus et veillent à la satisfaction de vos hôtes.",
      "Grâce à cette communication proactive, disponible à toute heure, vos séjours se déroulent sans accroc : organisation des arrivées, informations pratiques, suivi des demandes particulières… Nous vous aidons à offrir la meilleure expérience possible à vos voyageurs.",
    ],
  },
  {
    id: 'annonce', title: "Création d'une annonce optimisée", image: '/images/image%2016.webp',
    lead: 'Des annonces Airbnb qui font la différence, pour booster vos revenus',
    paragraphs: [
      "Nos experts en optimisation mettent en valeur chaque atout de votre bien à travers une annonce pensée pour séduire. Rédaction percutante, photos professionnelles, référencement optimisé : chaque détail est travaillé pour attirer les voyageurs et multiplier les réservations.",
      "Nous étudions le marché en permanence afin de définir un positionnement tarifaire compétitif, et nous ajustons régulièrement votre annonce en fonction des tendances pour assurer visibilité, attractivité et rentabilité.",
    ],
  },
  {
    id: 'maintenance', title: 'Maintenance', image: '/images/image%2012.webp',
    lead: 'Une maintenance complète : votre bien entre de bonnes mains',
    paragraphs: [
      "Notre équipe technique veille à ce que votre location Airbnb soit toujours en parfait état. Petites réparations ou interventions plus importantes : nos artisans qualifiés interviennent rapidement pour garantir le confort de vos voyageurs et préserver la valeur de votre bien dans la durée.",
      "Notre approche est préventive : contrôles réguliers des équipements et prise en charge des urgences techniques 7j/7, pour que vous puissiez louer en toute sérénité.",
    ],
  },
  {
    id: 'menage-linge', title: 'Coordination du ménage et du linge', image: '/images/image%2011.webp',
    lead: "Une propreté irréprochable : l'excellence hôtelière pour vos voyageurs",
    paragraphs: [
      "Nous nous engageons à offrir un logement impeccable à chaque séjour. Après chaque départ, nos équipes de ménage professionnelles réalisent un nettoyage complet, du sol au plafond, avec une attention minutieuse portée à chaque détail.",
      "Nous gérons aussi l'ensemble du cycle du linge : fourniture, lavage, repassage et mise en place de draps et de serviettes de qualité hôtelière, pour un confort digne d'un séjour premium.",
      "Un contrôle qualité systématique et le réapprovisionnement en produits d'accueil complètent ce service, afin de maintenir des standards élevés et de satisfaire pleinement vos hôtes.",
    ],
  },
]
