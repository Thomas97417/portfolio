# Déployer le portfolio

TanStack Start rend le portfolio côté serveur. Choisissez un hébergeur qui accepte un processus Node.js. Le site lit les projets et les traductions dans le dépôt et sert les images depuis ses fichiers publics.

## Compiler

Utilisez Bun 1.4.5 et Node.js 22.22.2 ou une version LTS plus récente. Exécutez les commandes depuis la racine du dépôt.

Pour fixer l’origine des liens canoniques, des aperçus de partage et du plan du site, définissez `VITE_SITE_URL` avant la compilation, par exemple `https://portfolio.example.com`. Vous pouvez aussi la renseigner dans [apps/web/.env](../apps/web/.env.example). Si elle est vide, le site utilise l’origine de la requête.

```bash
bun install --frozen-lockfile
bun run check-types
bun run build
```

La compilation utilise Sharp pour créer les icônes et les aperçus de partage. Installez les dépendances de développement sur la machine de compilation. Conservez les dossiers `apps/web/dist/client` et `apps/web/dist/server` ainsi que les dépendances d’exécution du monorepo.

## Démarrer le serveur

Configurez la racine du dépôt comme dossier de travail sur l’hébergeur et lancez la commande suivante.

```bash
bun run start
```

Le serveur `srvx` écoute sur le port fourni par l’hébergeur via `PORT`. Il sert les fichiers publics de `dist/client` et transmet les autres requêtes à TanStack Start.

## Vérifier la mise en ligne

- Ouvrez `/` en français et `/en` en anglais. Vérifiez le changement de langue, les galeries et le lien de contact.
- Vérifiez que `/robots.txt` renvoie vers `/sitemap.xml` et que ce dernier contient les deux adresses publiques.
- Vérifiez les aperçus de partage dans `/generated/share.png` et `/generated/share-en.png`.
