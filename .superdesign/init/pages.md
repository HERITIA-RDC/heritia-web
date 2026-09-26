# Arbres de dépendances des pages principales

## `/` — Home

Entrée : `src/pages/Home/HomePage.tsx`

- `src/features/home/components/Hero/Hero.tsx`
- `src/features/home/components/Exploration/ExplorationSection.tsx`
  - `src/features/home/components/Exploration/ExplorationCard.tsx`
- `src/shared/components/WeeklyTreasure/WeeklyTreasure.tsx`
- `src/features/home/components/Statistics/HeritageStats.tsx`
- `src/features/home/components/JoinAdventure/JoinAdventure.tsx`
- `src/shared/loading/useCriticalImages.ts`
- `src/core/router/RoutePending.tsx`

## `/explorer/:topicSlug?` — Explorer

Entrée : `src/pages/Explorer/ExplorerPage.tsx`

- `src/features/explorer/pages/ExplorerDashboard.tsx`
  - `src/features/explorer/context/ExplorerContext.tsx`
  - `src/features/explorer/components/ExplorerNavigation.tsx`
  - `src/features/explorer/components/ExplorerExperience.tsx`
  - `src/features/explorer/components/ExplorerSection.tsx`
  - `src/features/explorer/components/ContextualDashboard.tsx`
  - modules `history`, `kingdoms`, `peoples`, `languages`, `culture`, `territories`, `nature`, `heritage`

## `/chronologie/:periodSlug?` — Chronologie

Entrée : `src/features/chronology/pages/ChronologyDashboard.tsx`

- `src/features/chronology/hooks/useChronology.ts`
- `src/features/chronology/components/ChronologyHeroVisual.tsx`
- `src/features/chronology/components/ChronologyTimeline.tsx`
- `src/features/chronology/components/ChronologyPeriod.tsx`
- `src/features/chronology/components/ChronologyReferenceIndex.tsx`
- `src/features/chronology/chronology.css`

## `/musee/:sectionId?/:recordId?` — Musée

Entrée : `src/pages/Museum/MuseumPage.tsx`

- `src/features/museum/pages/MuseumDashboard.tsx`
  - `src/features/museum/hooks/useMuseum.ts`
  - `src/features/museum/components/MuseumNavigation.tsx`
  - `src/features/museum/components/MuseumRecord.tsx`
  - `src/features/museum/components/Object3DBoundary.tsx`

## Cible `/articles`

Nouveau module devant réutiliser :

- shell `PublicLayout`, Navbar et Footer ;
- navigation sticky d’Explorer/Musée ;
- `Button`, `Card`, `EmptyState`, `Loader`, `SafeImage`, `Container`, `Section` ;
- Guardian via `GuardianContext` et un adaptateur de contexte Article ;
- donnée Featured unique consommée par Home et Articles ;
- assets `src/assets/images/articles/*`.

