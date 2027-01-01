# Guide du dépôt

## Structure

- `apps/web` contient le frontend React et TanStack Start.
- `apps/web/src/components/portfolio` regroupe les composants et les données du portfolio. Les traductions sont dans `apps/web/messages` et les visuels dans `apps/web/public/portfolio`.
- `packages/config` fournit la configuration de l’application et de TypeScript. `packages/env` valide l’origine publique facultative du site.

## Stack et interface

- Utiliser TanStack Start pour les routes et le rendu de l’application. Les projets sont définis dans `apps/web/src/components/portfolio/projects.ts`.
- Utiliser Bun pour installer les dépendances et lancer les scripts du monorepo. Utiliser Vite pour le serveur de développement et la compilation de `apps/web`.
- Privilégier les classes utilitaires Tailwind CSS et les tokens du thème existant pour les styles.
- Privilégier les composants shadcn/ui. Réutiliser les composants présents dans `apps/web/src/components/ui` et consulter le catalogue shadcn/ui lorsqu’il manque un composant adapté.

## Organisation du code

- **Garder les fichiers courts.** Dès qu’un fichier devient trop long pour être lu et maintenu facilement, le découper en modules cohérents, chacun avec une responsabilité claire.
- Extraire des sous-composants quand cela rend le code plus facile à lire et à comprendre. Les rendre réutilisables lorsque plusieurs fonctionnalités en ont besoin.
- Regrouper les composants et les fichiers associés par fonctionnalité. Ajouter un sous-dossier lorsqu’il clarifie le rôle des fichiers ou aide à les retrouver.
- Avant de créer une fonction utilitaire, chercher dans tout le dépôt si une fonction couvre déjà le même besoin ou un besoin proche. La réutiliser ou l’adapter si elle convient. Regrouper les utilitaires dans le même dossier au sein de chaque workspace, par exemple `apps/web/src/lib` pour le frontend.

## Commandes

- `bun install` installe les dépendances du monorepo. La version déclarée est Bun `1.4.5`.
- `bun run dev` lance le portfolio depuis la racine du dépôt.
- `bun run check-types` vérifie les types. `bun run test` teste le portfolio et le rendu serveur dans les deux langues.
- `bun run build` compile le projet et `bun run start` démarre le serveur de production.

## Configuration locale

Les chemins de `.worktreeinclude` désignent les fichiers de configuration locale à copier dans les worktrees gérés par Codex. Ces fichiers sont ignorés par Git. Les variables préfixées par `VITE_` sont accessibles dans le navigateur.
