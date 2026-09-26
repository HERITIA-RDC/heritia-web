# Routes HERITIA

Routeur : React Router 7 avec `createBrowserRouter`, défini dans `src/core/router/router.tsx`. Les modules lourds sont chargés avec `React.lazy` et `Suspense`.

## Routes publiques actives

| URL | Composant | Layout |
| --- | --- | --- |
| `/` | `src/pages/Home/HomePage.tsx` | `PublicLayout` |
| `/explorer` et `/explorer/:topicSlug` | `src/pages/Explorer/ExplorerPage.tsx` | `PublicLayout` |
| `/chronologie` et `/chronologie/:periodSlug` | `src/features/chronology/pages/ChronologyDashboard.tsx` | `PublicLayout` |
| `/musee`, `/musee/:sectionId`, `/musee/:sectionId/:recordId` | `src/pages/Museum/MuseumPage.tsx` | `PublicLayout` |
| `/guardian` | `src/pages/Guardian/GuardianPage.tsx` | `PublicLayout` |

## Articles avant développement

`/articles/*` est actuellement inclus dans `plannedPublicSections` et rend `UnavailablePage`. Les fichiers `src/pages/Articles/ArticlesPage.tsx`, `ArticlePage.tsx` et `index.ts` sont vides.

## Cible Articles

- `/articles` : dashboard éditorial général.
- `/articles/:sectionId` : contexte de section (`a-la-une`, `histoire`, `culture-societe`, `patrimoine`, `dossiers`, `temoignages`, `actualites`).
- `/articles/lire/:slug` : lecture d’un article, afin d’éviter l’ambiguïté entre slug d’article et identifiant de section.

Le segment de route est la source de vérité, comme pour Explorer, Chronologie et Musée. Le sous-menu Navbar existant ne doit pas être dupliqué dans un état local.

