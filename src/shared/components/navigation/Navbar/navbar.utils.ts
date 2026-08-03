import type {
  NavbarMegaMenuSection,
  NavbarNavigationItem,
} from "./navbar.types";

/* -------------------------------------------------------------------------- */
/*                               Navigation                                   */
/* -------------------------------------------------------------------------- */

/**
 * Vérifie si un élément est actif.
 */
export function isActiveItem(
  currentPath: string,
  item: NavbarNavigationItem,
) {
  if (!item.href) {
    return false;
  }

  return (
    currentPath === item.href ||
    currentPath.startsWith(`${item.href}/`)
  );
}

/**
 * Recherche un élément de navigation par son id.
 */
export function findNavigationItem(
  items: NavbarNavigationItem[],
  id: string,
): NavbarNavigationItem | undefined {
  for (const item of items) {
    if (item.id === id) {
      return item;
    }

    if (item.children) {
      const child = findNavigationItem(
        item.children,
        id,
      );

      if (child) {
        return child;
      }
    }
  }

  return undefined;
}

/**
 * Recherche un élément de navigation par son href.
 */
export function findNavigationByHref(
  items: NavbarNavigationItem[],
  href: string,
): NavbarNavigationItem | undefined {
  for (const item of items) {
    if (item.href === href) {
      return item;
    }

    if (item.children) {
      const child = findNavigationByHref(
        item.children,
        href,
      );

      if (child) {
        return child;
      }
    }
  }

  return undefined;
}

/* -------------------------------------------------------------------------- */
/*                              Mega Menu                                     */
/* -------------------------------------------------------------------------- */

/**
 * Recherche une section de Mega Menu.
 */
export function findMegaMenuSection(
  sections: NavbarMegaMenuSection[],
  id: string,
): NavbarMegaMenuSection | undefined {
  return sections.find(
    (section) => section.id === id,
  );
}

/**
 * Aplati toutes les entrées d'un Mega Menu.
 */
export function flattenMegaMenu(
  sections: NavbarMegaMenuSection[],
): NavbarNavigationItem[] {
  return sections.flatMap((section) =>
    section.columns.flatMap(
      (column) => column.items,
    ),
  );
}

/* -------------------------------------------------------------------------- */
/*                                Search                                      */
/* -------------------------------------------------------------------------- */

/**
 * Recherche dans les éléments de navigation.
 */
export function searchNavigation(
  items: NavbarNavigationItem[],
  query: string,
) {
  const search = query.toLowerCase();

  return items.filter((item) =>
    item.label.toLowerCase().includes(search),
  );
}

/* -------------------------------------------------------------------------- */
/*                               Formatting                                   */
/* -------------------------------------------------------------------------- */

/**
 * Tronque un texte.
 */
export function truncate(
  value: string,
  maxLength: number,
) {
  if (value.length <= maxLength) {
    return value;
  }

  return `${value.slice(0, maxLength)}…`;
}