# Layouts partagés HERITIA

## PublicLayout

- Source : `src/core/router/router.tsx`
- Structure : Navbar fixe, Breadcrumbs, contenu animé, Footer.

```tsx
export const PublicLayout = () => (
  <div className="flex min-h-screen flex-col bg-white">
    <Navbar />
    <Breadcrumbs />
    <ScrollToTopOnSectionChange />
    <main className="flex-1">
      <PageEntrance><Outlet /></PageEntrance>
    </main>
    <Footer />
  </div>
);
```

## Navbar

- Source : `src/shared/components/navigation/Navbar/Navbar.tsx`
- Composition : `NavbarLeft`, `NavbarCenter`, `NavbarRight`, navigation mobile et overlays globaux.

```tsx
export function Navbar({ className }: { className?: string }) {
  return (
    <header className={cn("sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl", className)}>
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <NavbarLeft />
        <NavbarCenter />
        <NavbarRight />
      </div>
      <MobileNavigation />
    </header>
  );
}
```

La Navbar ferme déjà automatiquement les mega-menus après navigation via `MegaMenu.onClickCapture` et lors du changement de chemin via `NavigationDropdown`.

## Footer

- Source : `src/shared/components/navigation/Footer/Footer.tsx`
- Structure : fond emerald-950, identité HERITIA, navigation, ressources, contact, projet et barre légale. Le lien Articles existe déjà.

## Navigation contextuelle

- Classe partagée : `.heritia-context-navigation` dans `src/index.css`.
- Comportement : `position: sticky; top: var(--heritia-navbar-height); z-index: 30`.
- Références : `ExplorerNavigation.tsx` et `MuseumNavigation.tsx`.

