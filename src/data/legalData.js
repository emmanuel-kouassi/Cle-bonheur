// Informations de la page « Mentions légales ». Remplissez les champs vides (laissez '' pour ne pas afficher une ligne).
export const legal = {
  brand: 'Clé & Bonheur',
  updatedAt: 'décembre 2026',

  // ÉDITEUR = la personne ou la société qui publie le site (votre ami), pas le logiciel utilisé pour le coder.
  publisher: {
    companyName: '',   // nom commercial ou dénomination sociale, ex. « Clé & Bonheur »
    ownerName: '',     // nom et prénom du dirigeant (obligatoire pour un entrepreneur individuel)
    status: '',        // ex. « Entrepreneur individuel », « SASU », « SAS », « EURL »
    address: '',       // adresse du domicile ou du siège (obligatoire)
    phone: '',         // téléphone (obligatoire)
    email: 'CleEtBonheur@gmail.com',
    siret: '',         // à saisir dès réception du numéro
    siretPending: true, // tant que siret est vide : affiche « en cours d'immatriculation »
    vat: '',           // TVA intracommunautaire, si applicable
    rcs: '',           // ville du RCS, si société commerciale
    capital: '',       // capital social, si société
  },
  publicationDirector: '', // directeur de la publication (en général le dirigeant)

  host: { name: 'Vercel Inc.', address: '440 N Barranca Ave #4133, Covina, CA 91723, États-Unis', phone: '+1 951-383-6898', website: 'https://vercel.com' },

  retention: '3 ans', // durée de conservation des messages reçus (à confirmer)
  designCredit: '',   // ex. « Conception et développement : Prénom Nom » (facultatif)
}
