# Thème HERITIA

## Résumé des tokens

- Police unique : `Geist Variable`, sans-serif (`@fontsource-variable/geist`).
- Fond dominant : blanc `#fff`.
- Couleur de marque : gamme Tailwind emerald ; surfaces majeures `emerald-950`, actions `emerald-600/700`, accents légers `emerald-50/100`.
- Texte : `slate-950` à `slate-500` selon hiérarchie.
- Chronologie : `--heritia-memory-accent: #8f3d32`, ink `#71352d`, wash `#f5ebe7`.
- Musée : `--heritia-museum-accent: #435766`, ink `#2f414d`, wash `#eef2f4`.
- Radius de base : `0.625rem`; l’UI emploie principalement `rounded-xl`, `rounded-2xl` et `rounded-3xl`.
- Ombres : douces, vertes ou slate, jamais décoratives agressives.
- Largeur principale : `max-w-7xl`, gouttières `px-4 sm:px-6 lg:px-8`.
- Navigation globale : 5rem + 1px ; navigation contextuelle sticky immédiatement dessous.
- Motion : 0.2 s court, 0.65 s moyen, easing `[0.22, 1, 0.36, 1]`; respecte `prefers-reduced-motion`.
- Responsive : mobile d’abord, puis `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536.

## Source brute principale

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
@import "@fontsource-variable/geist";

:root {
  --heritia-navbar-height: calc(5rem + 1px);
  --heritia-memory-accent: #8f3d32;
  --heritia-memory-ink: #71352d;
  --heritia-memory-line: #cda398;
  --heritia-memory-wash: #f5ebe7;
  --heritia-museum-accent: #435766;
  --heritia-museum-ink: #2f414d;
  --heritia-museum-line: #b9c5cc;
  --heritia-museum-wash: #eef2f4;
  --radius: 0.625rem;
}

@theme inline {
  --font-heading: var(--font-sans);
  --font-sans: "Geist Variable", sans-serif;
}

.heritia-context-navigation {
  position: sticky;
  top: var(--heritia-navbar-height);
  z-index: 30;
}
```

Configuration : Vite 8 + plugin React + Tailwind CSS v4. Aucun `tailwind.config` séparé ; les tokens sont dans `src/index.css`.

