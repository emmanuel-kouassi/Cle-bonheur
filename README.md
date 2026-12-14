# Clé & Bonheur — site vitrine + simulateur (React + Vite)

## Lancer le projet
```bash
npm install
npm run dev      # http://localhost:5173
npm test         # tests du calcul d'estimation
npm run build    # génère le dossier dist/
```

## Où modifier quoi
| Je veux changer…                         | Fichier                          |
|------------------------------------------|----------------------------------|
| Tarifs, bonus, commissions, occupation   | `src/data/estimationConfig.js`   |
| Questions / réponses de la FAQ           | `src/data/faqData.js`            |
| Textes des services                      | `src/data/servicesData.js`       |
| Couleurs et styles                       | `src/index.css` (variables `:root`) |

## Photos
Déposez vos images dans `public/images/` avec ces noms : `hero.jpg`, `hero-services.jpg`,
`service-1.jpg` … `service-5.jpg`, `contact.jpg`. Tant qu'elles sont absentes, un dégradé doré s'affiche.

## Formulaire de contact
Copiez `.env.example` en `.env` et renseignez `VITE_WEB3FORMS_KEY` (clé gratuite sur web3forms.com).
Sans clé, le bouton ouvre le mail de l'utilisateur (mailto) vers `VITE_CONTACT_EMAIL`.
Sur Vercel/Netlify, ajoutez ces variables dans les réglages du projet.

## Déployer
Vercel ou Netlify : importez le dépôt, commande `npm run build`, dossier `dist`.
`vercel.json` et `public/_redirects` gèrent déjà la navigation multi-pages.

## À compléter
Textes FAQ/services (exemples), tarifs du simulateur (valeurs indicatives), mentions légales du footer.
