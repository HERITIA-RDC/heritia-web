# Composants partagés HERITIA

Le projet utilise des primitives React personnalisées, Tailwind CSS v4, `class-variance-authority` et `tailwind-merge`. Pour le module Articles, les primitives à réutiliser sont `Button`, `Card`, `Input`, `EmptyState`, `Loader`, `Container`, `Section`, `Grid` et `SafeImage`.

## Button

- Source : `src/shared/components/ui/Button/Button.tsx`
- Rôle : bouton officiel, compatible lien via Radix `Slot`.

```tsx
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/shared/utils/cn";
import { buttonVariants } from "./buttonVariants";
import type { ButtonProps } from "./types";

export function Button({ className, variant, size, rounded, asChild = false, loading = false, leftIcon, rightIcon, children, disabled, ...props }: ButtonProps) {
  const buttonClassName = cn(buttonVariants({ variant, size, rounded }), className);
  if (asChild) return <Slot className={buttonClassName} {...props}>{children}</Slot>;
  return (
    <button className={buttonClassName} disabled={disabled || loading} {...props}>
      {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
}
```

## Card

- Source : `src/shared/components/data-display/Card/Card.tsx`
- Rôle : surface officielle avec sous-composants `Header`, `Content` et `Footer`.

```tsx
import { cn } from "@/shared/utils/cn";
import { cardVariants } from "./cardVariants";
import type { CardProps, CardSectionProps } from "./types";

function Card({ as: Component = "div", className, variant, padding, rounded, children, ...props }: CardProps) {
  return <Component className={cn(cardVariants({ variant, padding, rounded }), className)} {...props}>{children}</Component>;
}
function Header({ className, children, ...props }: CardSectionProps) {
  return <div className={cn("mb-5 flex flex-col gap-2", className)} {...props}>{children}</div>;
}
function Content({ className, children, ...props }: CardSectionProps) {
  return <div className={cn("flex flex-col gap-4", className)} {...props}>{children}</div>;
}
function Footer({ className, children, ...props }: CardSectionProps) {
  return <div className={cn("mt-6 flex items-center justify-between", className)} {...props}>{children}</div>;
}
Card.Header = Header;
Card.Content = Content;
Card.Footer = Footer;
export { Card };
```

## Container

- Source : `src/shared/components/layout/Container/Container.tsx`
- Rôle : largeur et gouttières partagées.

```tsx
import type { ContainerProps } from "./types";
import { cn } from "@/shared/utils/cn";

export function Container({ size = "xl", className, children }: ContainerProps) {
  const sizes = { sm: "max-w-3xl", md: "max-w-5xl", lg: "max-w-6xl", xl: "max-w-7xl", full: "max-w-none" };
  return <div className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizes[size], className)}>{children}</div>;
}
```

## Section

- Source : `src/shared/components/layout/Section/Section.tsx`
- Rôle : rythme vertical officiel.

```tsx
import type { SectionProps } from "./types";
import { Container } from "../Container";
import { cn } from "@/shared/utils/cn";

export function Section({ children, className, container = true, containerSize = "xl", spacing = "lg" }: SectionProps) {
  const spacings = { sm: "py-8", md: "py-12", lg: "py-16", xl: "py-24" };
  const content = container ? <Container size={containerSize}>{children}</Container> : children;
  return <section className={cn(spacings[spacing], className)}>{content}</section>;
}
```

## SafeImage

- Source : `src/shared/components/media/SafeImage.tsx`
- Rôle : image stable avec fallback accessible.

```tsx
import { useState, type ImgHTMLAttributes } from "react";
import { cn } from "@/shared/utils/cn";
type Props = ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string };

export function SafeImage({ src, alt, className, onError, ...props }: Props) {
  return <SafeImageSource key={src} src={src} alt={alt} className={className} onError={onError} {...props} />;
}
function SafeImageSource({ src, alt, className, onError, ...props }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div role="img" aria-label={`${alt} — visuel indisponible`} className={cn(className, "flex items-center justify-center bg-emerald-950 p-4 text-center text-xs font-semibold text-white")}>Visuel indisponible</div>;
  return <img {...props} src={src} alt={alt} className={className} onError={(event) => { setFailed(true); onError?.(event); }} />;
}
```

## Feedback et champs

- `src/shared/components/feedback/EmptyState/EmptyState.tsx` : état vide officiel, signature `logo-Herita2.png`, variantes default/search/locked, actions avec `Button`.
- `src/shared/components/feedback/Loader/Loader.tsx` : loader global HERITIA, signature `logo-Herita2.png` et libellé configurable.
- `src/shared/components/ui/Input/Input.tsx` : champ officiel, icônes latérales et états d’erreur.
- `src/shared/components/layout/Grid/Grid.tsx` : grille responsive configurable ; Articles peut la compléter par une composition éditoriale contrôlée.

