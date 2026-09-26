# Composants extractibles

## Navbar
- Source : `src/shared/components/navigation/Navbar/Navbar.tsx`
- Catégorie : layout
- Description : navigation globale desktop/mobile avec mega-menus.
- Props extractibles : `activeItem`, `openedMegaMenu`, états des overlays.
- Éléments fixes : logo, hauteur 5rem, style blanc/emerald.

## Footer
- Source : `src/shared/components/navigation/Footer/Footer.tsx`
- Catégorie : layout
- Description : pied de page global emerald-950.
- Props extractibles : aucune pour Articles.
- Éléments fixes : identité, liens et blocs institutionnels.

## ContextNavigation
- Sources : `ExplorerNavigation.tsx`, `MuseumNavigation.tsx`, `.heritia-context-navigation`.
- Catégorie : layout
- Description : barre contextuelle sticky, scrollable sur petit écran.
- Props extractibles : `activeItem`, destinations, libellé du module.

## WeeklyTreasure
- Source : `src/shared/components/WeeklyTreasure/WeeklyTreasure.tsx`
- Catégorie : basic
- Description : représentation Home du contenu éditorial hebdomadaire.
- Props extractibles : `treasure`, `isFavorite`, `onDiscover`, `onFavorite`.
- Éléments fixes : composition immersive emerald.

## Button
- Source : `src/shared/components/ui/Button/Button.tsx`
- Catégorie : basic
- Description : bouton officiel HERITIA.
- Props extractibles : `variant`, `size`, `rounded`, `loading`, icônes.

## Card
- Source : `src/shared/components/data-display/Card/Card.tsx`
- Catégorie : basic
- Description : surface officielle composable.
- Props extractibles : `variant`, `padding`, `rounded`, élément racine.

## EmptyState
- Source : `src/shared/components/feedback/EmptyState/EmptyState.tsx`
- Catégorie : basic
- Description : état vide officiel signé par le logo HERITIA.
- Props extractibles : `title`, `description`, `variant`, actions, mode compact.

## Loader
- Source : `src/shared/components/feedback/Loader/Loader.tsx`
- Catégorie : basic
- Description : chargement global avec signature HERITIA.
- Props extractibles : `label`, taille et présence du libellé.

## ArticleCard cible
- Source future : `src/features/articles/components/ArticleCard.tsx`
- Catégorie : basic
- Description : même structure accessible, quatre variantes contrôlées `featured`, `large`, `standard`, `compact`.
- Props extractibles : `article`, `variant`, priorité d’image.

