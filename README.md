# Portfolio — Emmanuel Poulin

Portfolio personnel de développeur web et mobile fullstack JavaScript.

**→ [portfolio-sooty-five-46.vercel.app](https://portfolio-sooty-five-46.vercel.app)**

---

## Stack

- **Next.js 16** (App Router) et **React 19**
- **TypeScript** en mode strict
- **Tailwind CSS 4**
- Déploiement continu sur **Vercel** à chaque `push`

## Ce que contient le projet

**Composants typés et réutilisables.** `Projet` et `Screenshots` sont alimentés par un tableau de données : ajouter un projet ne demande aucune modification du rendu. Les liens facultatifs — démo, dépôt, APK — s'affichent en rendu conditionnel selon ce que le projet possède.

**Galerie cliquable.** Les captures d'écran s'ouvrent en plein écran sur fond assombri. Composant client, état React, fermeture au clic, navigation et activation au clavier.

**Images optimisées** via `next/image` : redimensionnement automatique, formats modernes, et réservation de l'espace avant chargement pour éviter les décalages de mise en page.

**Métadonnées complètes** — titre, description, Open Graph et image d'aperçu 1200 × 630 pour les partages sur les réseaux sociaux.

**Responsive** conçu mobile d'abord.

## Qualité

Mesures Lighthouse, profil mobile :

| Performance | Accessibilité | Bonnes pratiques | SEO |
|:---:|:---:|:---:|:---:|
| 85 | 100 | 100 | 100 |

## Lancer en local

```bash
git clone https://github.com/alpha-spire/portfolio.git
cd portfolio
npm install
npm run dev
```

Le site est alors accessible sur `http://localhost:3000`.

## Structure

```
app/          layout, page et métadonnées (App Router)
components/   composants réutilisables
public/       images, CV, favicon, image Open Graph
```

---

## À propos

Développeur web et mobile fullstack JavaScript, en reconversion après une carrière dans l'enseignement des sciences physiques puis de la spécialité NSI.

- [CV (PDF)](https://portfolio-sooty-five-46.vercel.app/cv-emmanuel-poulin.pdf)
- [LinkedIn](https://www.linkedin.com/in/emmanuel-poulin-737542384/)
