import { NavigationDropdown } from "./NavigationDropdown";
import { NavigationLink } from "./NavigationLink";

import type { NavbarNavigationItem } from "../navbar.types";

interface NavigationItemProps {
  item: NavbarNavigationItem;

  active?: boolean;
}

/**
 * Élément de navigation.
 *
 * Choisit automatiquement entre un lien simple
 * ou un déclencheur de MegaMenu.
 */
export function NavigationItem({
  item,
  active = false,
}: NavigationItemProps) {
  if (item.megaMenu) {
    return (
      <NavigationDropdown
        item={item}
        active={active}
      />
    );
  }

  return (
    <NavigationLink
      item={item}
      active={active}
    />
  );
}