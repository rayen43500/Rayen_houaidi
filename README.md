# Portfolio de Rayen Houaidi (HRA DEV)

Projets, services et parcours. React, TypeScript, Vite, Tailwind CSS. Noir, orange et blanc, avec un bouton pour changer de fond.

Chaque page est écrite en HTML complet au moment du build, pour que Google et les réseaux sociaux lisent le contenu sans JavaScript.

## Commandes

```bash
npm install
npm run dev       # développement : http://localhost:5173/Rayen_houaidi/
npm run build     # production, dans dist/
npm run preview   # vérifier dist/ en local
```

## Où modifier quoi

| Je veux changer | Fichier |
| --- | --- |
| Disponibilité, email, téléphone, réseaux, adresse du site | `src/config/site.ts` |
| Projets | `src/content/projects.ts` |
| Services, parcours, compétences | `src/content/profile.ts` |
| Titres et descriptions affichés dans Google | `src/seo.ts` |
| Photo | `public/images/rayen-houaidi*` |
| Couleurs (fond noir et fond blanc) | `src/index.css`, `tailwind.config.js` |
| Explication et vidéo de Secrétaire Dalenda | `src/components/DalendaShowcase.tsx`, `public/dalanda.mp4` |

## Ajouter un projet

1. Ajouter une entrée dans `projects` (`src/content/projects.ts`). Sa page, son adresse `/projets/<slug>/` et le sitemap suivent.
2. Déposer les captures dans `public/images/projets/` : `<nom>-800.webp` et `<nom>-1600.webp`.
3. Déposer l'image de partage (1200 x 630) : `public/images/partage/<slug>.jpg`.

## Mise en ligne sur GitHub Pages

GitHub publie le dossier `docs/` de la branche `main`. Après une modification :

```bash
npm run publier                    # construit le site dans docs/
git add -A
git commit -m "Ce que j'ai changé"
git push
```

Réglage à faire une seule fois sur GitHub : Settings > Pages > Deploy from a branch > `main` et `/docs`.

## Mise en ligne sur Cloudflare

Cloudflare construit et publie le site à chaque `git push`, selon `wrangler.jsonc`. Commande de déploiement dans le tableau de bord : `npx wrangler deploy`.

Si Cloudflare devient l'adresse principale, mettre cette adresse dans `SITE_URL` (`src/config/site.ts`) : c'est elle qui est indiquée à Google.

## Vidéo de Secrétaire Dalenda

Si `public/dalanda.mp4` existe, la page l'affiche. Sinon, elle montre deux captures. Pour publier la vidéo, retirer sa ligne de `.gitignore`.

## Être trouvé sur Google

1. Dans [Google Search Console](https://search.google.com/search-console), ajouter une propriété « Préfixe de l'URL » avec l'adresse exacte du site.
2. Choisir la validation « Balise HTML », copier le code dans `GOOGLE_SITE_VERIFICATION` (`src/config/site.ts`), puis redéployer.
3. Dans « Sitemaps », envoyer `sitemap.xml`.
4. Dans « Inspection de l'URL », demander l'indexation de l'accueil et des pages projet.

Sur une adresse `github.io/Rayen_houaidi/`, Google ne lit pas `robots.txt` (il doit être à la racine du domaine) : l'envoi du sitemap est donc indispensable.

## Changer de domaine

Modifier `SITE_URL` dans `src/config/site.ts`, puis relancer le build.
