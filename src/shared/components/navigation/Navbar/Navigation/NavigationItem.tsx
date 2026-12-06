import { NavigationDropdown } from "./NavigationDropdown";
import { NavigationLink } from "./NavigationLink";

import type { NavbarMenuConfig } from "../config/config.types";

interface NavigationItemProps {
  item: NavbarMenuConfig;

  active?: boolean;

  className?: string;

  onClick?: () => void;
}

/**
 * Décide automatiquement si un élément
 * est un simple lien ou un MegaMenu.
 */
export function NavigationItem({
  item,
  active = false,
  className,
  onClick,
}: NavigationItemProps) {
  if (item.megaMenu) {
    return (
      <NavigationDropdown
        item={item}
        className={className}
        onClick={onClick}
      />
    );
  }

  return (
    <li className="relative flex h-full items-center">
      <NavigationLink item={item} active={active} className={className} onClick={onClick} />
    </li>
  );
}
