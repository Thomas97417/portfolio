# Activer l’espace privé avec Convex

Le [portfolio public](../README.md) lit ses projets dans le dépôt. Les comptes et les projets privés de Toma Stack sont indépendants de cette sélection. Créer un projet dans l’espace privé ne le publie pas dans la grille.

Ce guide suppose que les dépendances sont installées. Lancez les commandes depuis la racine du dépôt.

## 1. Choisir un déploiement de développement

Si vous n’avez pas encore choisi de déploiement, exécutez la commande suivante.

```bash
bun run dev:setup
```

Connectez-vous à [Convex](https://dashboard.convex.dev/) et choisissez un projet existant ou créez-en un avec un déploiement cloud. Si Turbo intercepte le clavier, appuyez sur **i**. La CLI enregistre la cible dans `packages/backend/.env.local`. Conservez ce fichier.

## 2. Relier le site au backend

```bash
bun run setup
```

L’[assistant](../scripts/setup.mjs) conserve les fichiers existants. Pour un déploiement vierge, acceptez la création du secret et du modèle local. Gardez `http://localhost:3001` comme origine locale et vérifiez les deux URL dans **Settings → URL and Deploy Key** du déploiement.

| Fichier | Contenu |
| --- | --- |
| [Modèle de `apps/web/.env`](../apps/web/.env.example) | `VITE_CONVEX_URL` en `.convex.cloud` et `VITE_CONVEX_SITE_URL` en `.convex.site` pour le même déploiement. `VITE_SITE_URL` peut rester vide en local. |
| [Modèle de `packages/backend/.env`](../packages/backend/.env.example) | `SITE_URL`, `BETTER_AUTH_SECRET`, `RESEND_API_KEY` et `EMAIL_FROM` à configurer sur le déploiement. |

Si vous réutilisez un déploiement, conservez le secret existant et ajoutez uniquement les valeurs manquantes dans **Settings → Environment Variables**. Vous pouvez aussi renseigner les fichiers à la main à partir des modèles. Les variables préfixées par `VITE_` sont publiques.

## 3. Configurer les e-mails

Pour un nouveau déploiement, créez une [clé d’envoi Resend](https://resend.com/docs/dashboard/api-keys/introduction). Dans `packages/backend/.env`, complétez `RESEND_API_KEY` et `EMAIL_FROM` en conservant l’origine et le secret préparés par l’assistant.

Pour un essai avec `onboarding@resend.dev`, utilisez l’adresse de votre compte Resend lors de l’inscription. Pour envoyer des e-mails à d’autres destinataires, utilisez une adresse sur un [domaine vérifié](https://resend.com/docs/dashboard/domains/introduction).

Avant l’import, vérifiez que `CONVEX_DEPLOYMENT` dans `packages/backend/.env.local` correspond bien au déploiement de développement vierge.

```bash
cd packages/backend
bunx --bun convex env set --from-file .env
cd ../..
```

Le backend lit les variables sur le déploiement. Vérifiez leur présence dans **Settings → Environment Variables**.

## 4. Tester les comptes

```bash
bun run dev
```

Vite sert le site et la CLI Convex synchronise les fonctions. Ouvrez directement [l’inscription](http://localhost:3001/sign-up), validez le lien reçu par e-mail, puis [connectez-vous](http://localhost:3001/sign-in). Dans [Projets](http://localhost:3001/projects), créez un projet ou ajoutez les exemples proposés lorsque la liste est vide.

![Liste des projets d’exemple dans l’espace privé de Toma Stack](images/premiers-projets.webp)

## Intégrations facultatives

Les options de [configuration](../packages/config/app.config.ts) permettent de désactiver chaque intégration. Pour les activer, renseignez les variables correspondantes.

| Service | Variables | Emplacement |
| --- | --- | --- |
| [Google](https://better-auth.com/docs/authentication/google) | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Convex |
| [GitHub](https://better-auth.com/docs/authentication/github) | `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Convex |
| Images et avatars Cloudflare R2 | `R2_BUCKET`, `R2_ENDPOINT`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` | Convex |
| Statistiques PostHog | `VITE_PUBLIC_POSTHOG_KEY`, `VITE_PUBLIC_POSTHOG_HOST` | `apps/web/.env` |

En local, enregistrez `http://localhost:3001/api/auth/callback/google` ou `http://localhost:3001/api/auth/callback/github` auprès du fournisseur concerné. Pour R2, créez un bucket privé par environnement. Convex [valide les images](../packages/backend/convex/lib/imagePolicy.ts) et génère des liens de lecture temporaires.

## Dépannage

| Symptôme | Vérification |
| --- | --- |
| Les pages de compte renvoient une erreur 404 | Vérifiez les deux URL Convex du frontend et les éventuelles valeurs prioritaires de `apps/web/.env.local`. Redémarrez Vite. |
| `Missing or invalid Convex variables` | Corrigez les valeurs indiquées sur le déploiement de développement. |
| Erreur d’origine à la connexion | Comparez l’adresse ouverte avec `SITE_URL`, port inclus. Vérifiez aussi `BETTER_AUTH_URL` si vous l’avez définie. |
| L’e-mail de vérification n’arrive pas | Consultez les indésirables et les journaux Resend. Vérifiez l’expéditeur avant de [demander un nouveau lien](http://localhost:3001/verify-email). |

Pour vérifier les redirections et le choix de langue, lancez `bun run --filter web test:auth`. Les tests du backend se lancent avec `bun test packages/backend/tests`. Pour la production, suivez le [guide de déploiement](deploiement.md).
