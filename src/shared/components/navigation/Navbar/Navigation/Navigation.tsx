import * as NavigationMenu from "@radix-ui/react-navigation-menu";

import { cn } from "@/shared/utils/cn";

import { navigationItems } from "../navbar.config";
import { NavigationItem } from "./NavigationItem";

interface NavigationProps {
  className?: string;
}

/**
 * Navigation principale de HERITIA.
 *
 * Ce composant assemble tous les éléments
 * de navigation à partir de la configuration.
 */
export function Navigation({
  className,
}: NavigationProps) {
  return (
    <NavigationMenu.Root
      className={cn(
        "relative flex items-center",
        className,
      )}
    >
      <NavigationMenu.List
        className="
          flex
          items-center
          gap-1
        "
      >
        {navigationItems.map((item) => (
          <NavigationItem
            key={item.id}
            item={item}
          />
        ))}
      </NavigationMenu.List>

      {/* Le MegaMenu sera affiché ici */}
      <NavigationMenu.Viewport
        className="
          absolute
          left-0
          top-full
          z-50
          mt-4
          w-full
          overflow-hidden
          rounded-3xl
          bg-white
          shadow-2xl
          data-[state=closed]:animate-out
          data-[state=open]:animate-in
        "
      />
    </NavigationMenu.Root>
  );
}