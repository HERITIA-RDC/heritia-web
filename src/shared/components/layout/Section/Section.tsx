import { cn } from "@/shared/utils/cn";

import type { SectionProps } from "./types";

/*Espacement vertical officiel de HERITIA.*/
const SECTION_CLASSES = "py-16 md:py-20 lg:py-24";

/*Composant Section.
 * Structure les différentes parties d'une page
 * en appliquant automatiquement les espacements
 * définis par le Design System.
 */
export function Section({
  as: Component = "section",
  children,
  className,
  withoutSpacing = false,
}: SectionProps) {
  return (
    <Component
      className={cn(
        !withoutSpacing && SECTION_CLASSES,
        className
      )}
    >
      {children}
    </Component>
  );
}