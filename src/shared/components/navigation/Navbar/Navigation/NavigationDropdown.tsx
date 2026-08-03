import * as NavigationMenu from "@radix-ui/react-navigation-menu";

import { NavigationLink } from "./NavigationLink";

import { useNavbar } from "../use-navbar";

import type { NavbarNavigationItem } from "../navbar.types";

interface NavigationDropdownProps {
  item: NavbarNavigationItem;

  active?: boolean;
}

/**
 * Déclencheur d'un MegaMenu.
 *
 * Ce composant gère uniquement l'ouverture
 * et la fermeture du menu.
 */
export function NavigationDropdown({
  item,
  active = false,
}: NavigationDropdownProps) {
  const {
    openedMegaMenu,
    setOpenedMegaMenu,
  } = useNavbar();

  const open = openedMegaMenu === item.id;

  function handleOpenChange(value: boolean) {
    setOpenedMegaMenu(
      value ? item.id : undefined,
    );
  }

  return (
    <NavigationMenu.Item>
      <NavigationMenu.Trigger
        asChild
        onPointerEnter={() =>
          handleOpenChange(true)
        }
        onPointerLeave={() =>
          handleOpenChange(false)
        }
        onClick={() =>
          handleOpenChange(!open)
        }
      >
        <NavigationLink
          item={item}
          active={active}
        />
      </NavigationMenu.Trigger>

      <NavigationMenu.Content>
        {/* MegaMenu viendra ici */}
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  );
}