import { cn } from "@/shared/utils/cn";

import { cardVariants } from "./cardVariants";

import type {
  CardProps,
  CardSectionProps,
} from "./types";

/**
 * Carte officielle du Design System HERITIA.
 */
function Card({
  as: Component = "div",
  className,
  variant,
  padding,
  rounded,
  children,
  ...props
}: CardProps) {
  return (
    <Component
      className={cn(
        cardVariants({
          variant,
          padding,
          rounded,
        }),
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

/**
 * En-tête de la carte.
 */
function Header({
  className,
  children,
  ...props
}: CardSectionProps) {
  return (
    <div
      className={cn(
        "mb-5 flex flex-col gap-2",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Contenu principal de la carte.
 */
function Content({
  className,
  children,
  ...props
}: CardSectionProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Pied de la carte.
 */
function Footer({
  className,
  children,
  ...props
}: CardSectionProps) {
  return (
    <div
      className={cn(
        "mt-6 flex items-center justify-between",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

Card.Header = Header;
Card.Content = Content;
Card.Footer = Footer;

export { Card };