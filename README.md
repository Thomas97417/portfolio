# <img src="apps/web/public/portfolio/mark.svg" width="28" alt=""> Portfolio de Thomas

Je suis développeur full-stack freelance. Ce portfolio présente six projets personnels et ma contribution à KSCAN, en français et en anglais. Pour les découvrir, faites glisser la grille dans n’importe quelle direction ou passez en vue liste.

[Me contacter](mailto:throuquette@hotmail.fr) · [LinkedIn](https://www.linkedin.com/in/thomas-rouquette-b2b98119b/) · [GitHub](https://github.com/Thomas97417)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/portfolio/grille-sombre.webp">
  <img src="docs/images/portfolio/grille-claire.webp" alt="La carte de Thomas au centre de la grille, entourée des couvertures de Fugace, Clik, Metadata Reader, Trame, KSCAN et Toma Stack.">
</picture>

## Les projets

| Projet | Ce qu’on peut faire | Liens |
| --- | --- | --- |
| **Toma Stack** | Démarrer une application avec des comptes et un espace privé. | [Code](https://github.com/Thomas97417/toma-stack) |
| **Clik** | Assembler des briques en 3D et modifier les créations de la communauté. | [Site](https://clik.build/) · [Code](https://github.com/Thomas97417/clik) |
| **Trame** | Découper un scénario, composer des planches de BD et publier un chapitre. | [Code](https://github.com/Thomas97417/easy-comics) |
| **Fugace** | Transférer des fichiers entre deux appareils par lien temporaire ou QR code. | [Site](https://fugace.link/) · [Code](https://github.com/Thomas97417/private-cloud) |
| **Metadata Reader** | Lire les données EXIF et les réglages de génération par IA, puis nettoyer les images par lot dans le navigateur. | [Site](https://www.metadata-reader.com/) · [Code](https://github.com/Thomas97417/metadata-reader) |
| **KSCAN** | Rechercher un emploi et suivre ses candidatures. | [Site](https://kscan.io/fr) |
| **The Page** | Remplacer un mot dans un texte collectif de cinquante mots. | [Code](https://github.com/Thomas97417/the-page) |

## Explorer le portfolio

La vue **Liste** affiche chaque projet une seule fois. Sur mobile, ouvrez la fiche de **Clik** et balayez la première image vers la gauche pour découvrir l’atelier 3D. Touchez l’image pour l’agrandir.

<p align="center">
  <a href="docs/images/portfolio/liste-mobile.webp"><img src="docs/images/portfolio/liste-mobile.webp" width="32%" alt="Vue liste des sept projets avec leur couverture et leur catégorie."></a>
  <a href="docs/images/portfolio/clik-mobile.webp"><img src="docs/images/portfolio/clik-mobile.webp" width="32%" alt="Fiche de Clik avec une maison en briques dans l’atelier 3D et les technologies utilisées."></a>
  <a href="docs/images/portfolio/trame-mobile.webp"><img src="docs/images/portfolio/trame-mobile.webp" width="32%" alt="Fiche de Trame avec l’accueil de l’atelier de BD et les miniatures de sa galerie."></a>
</p>

Dans chaque fiche, sélectionnez la petite couverture à côté du titre pour ouvrir **Détails du projet**. Vous y trouverez mon rôle, la période, le statut, le défi technique et les résultats chiffrés disponibles. Les durées des projets personnels sont des estimations en semaines ou en mois, de la première à la dernière modification connue au 2 janvier 2027. Le [rapport de validation de Clik](https://github.com/Thomas97417/clik/blob/main/docs/VALIDATION.md) détaille la mesure du poids de la liste de projets.

Dans les deux vues, sélectionnez mon avatar pour consulter mon profil ou **Me contacter** pour m’écrire.

- **Dans la grille**, utilisez les flèches pour vous déplacer et **Entrée** pour ouvrir une fiche. **Début** ramène à la carte de profil et rétablit le zoom à 100 %.
- **Dans une fiche**, **←** et **→** font défiler les visuels. **Échap** ferme le sous-menu ou l’image agrandie, puis la fiche.

## Dans le code

J’ai développé le site en **TypeScript** avec **React** et **TanStack Start**. L’interface utilise **Tailwind CSS** et **shadcn/ui**. **Paraglide** gère les traductions.

Pour créer l’effet de grille infinie, [le composant React](apps/web/src/components/portfolio/project-grid.tsx) ne garde que les cases visibles et une marge autour de l’écran. Quand une couverture se répète, [la grille](apps/web/src/lib/project-grid.ts) ne présente aux lecteurs d’écran que la copie la plus proche du centre.

- **Profil et projets** · [projects.ts](apps/web/src/components/portfolio/projects.ts) regroupe les liens, les technologies et les détails des projets. Dans le [parcours freelance](apps/web/src/components/portfolio/freelance-missions.tsx), Atelier Plissé et Studio Onde sont des exemples fictifs. La mission KSCAN a eu lieu d’avril à novembre 2025.
- **CV** · Placez le PDF dans `apps/web/public/portfolio/cv.pdf`, puis relancez le serveur de développement ou la compilation. En l’absence du fichier, le bouton affiche « CV bientôt disponible ».
- **Galeries** · [project-features.ts](apps/web/src/components/portfolio/project-features.ts) associe chaque visuel à sa légende. Le [guide des visuels](docs/portfolio-visuels.md) détaille les formats et la provenance des images.
- **Traductions** · Modifiez les mêmes clés dans les catalogues [français](apps/web/messages/fr.json) et [anglais](apps/web/messages/en.json).

## Lancer le portfolio

Avec Bun 1.4.5 et Node.js 22.22.2 ou une version LTS plus récente, exécutez ces commandes à la racine du dépôt.

```bash
bun install --frozen-lockfile
bun run dev
```

Le portfolio est disponible en [français](http://localhost:3001/) et en [anglais](http://localhost:3001/en). Le démarrage local ne nécessite ni fichier `.env` ni base de données.

Exécutez `bun run check-types` pour vérifier les types et `bun run test` pour tester le portfolio et le rendu serveur. Le [guide de déploiement](docs/deploiement.md) décrit la mise en production.
