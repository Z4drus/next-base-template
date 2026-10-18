# Template Next.js Bleeze

Base de départ vierge pour les projets web Bleeze : même stack, mêmes règles de qualité, aucun composant imposé. L'UI de chaque projet se construit sur mesure.

## Stack

- Next.js 16.4 (App Router, Turbopack), React 19.3
- TypeScript 6 en mode strict (`noUncheckedIndexedAccess`)
- Tailwind CSS 4, jetons de design centralisés dans `src/app/globals.css` (`@theme`)
- ESLint 10 (`eslint-config-next` + tri des imports) et Prettier
- En-têtes de sécurité par défaut (`next.config.ts`)

## Nouveau projet

```bash
gh repo create Z4drus/<nom-du-projet> --private --template Z4drus/next-base-template --clone
cd <nom-du-projet>
pnpm install
```

Puis :

- renommer `name` dans `package.json` ;
- remplacer « Nouveau projet » dans `src/app/layout.tsx` (metadata) et `src/app/page.tsx` ;
- mettre à jour ce README.

## pnpm uniquement

`npm` et `yarn` sont bloqués (`only-allow`). La version de pnpm est fixée par `packageManager`. Aucune version de Node n'est imposée (pas de champ `engines.node`) : Vercel utilise celle des réglages du projet.

## Scripts

| Commande            | Description                                          |
| ------------------- | ---------------------------------------------------- |
| `pnpm dev`          | Serveur de développement                             |
| `pnpm build`        | Build de production                                  |
| `pnpm start`        | Serveur de production                                |
| `pnpm typecheck`    | Types de routes (`next typegen`) puis `tsc --noEmit` |
| `pnpm lint`         | ESLint                                               |
| `pnpm lint:fix`     | ESLint avec corrections automatiques                 |
| `pnpm format`       | Formate le code avec Prettier                        |
| `pnpm format:check` | Vérifie le formatage                                 |

## Structure

```
src/
└── app/    # routes, layouts et pages (App Router)
```

## Versions épinglées

- **TypeScript 6** : TypeScript 7 n'est pas encore supporté par `typescript-eslint` (< 6.1).
- **ESLint 10** : supporté par `eslint-config-next` depuis la 16.4, mais `eslint-plugin-react`, `eslint-plugin-import` et `eslint-plugin-jsx-a11y` ne le déclarent pas encore. Les avertissements de peer dependencies sont acceptés dans `pnpm-workspace.yaml` ; retirer ces lignes quand les plugins seront à jour.
