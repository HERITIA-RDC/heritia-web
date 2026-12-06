/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface NavbarContextState {
  activeItem?: string;

  openedMegaMenu?: string;

  mobileOpen: boolean;

  searchOpen: boolean;

  searchQuery: string;

  notificationsOpen: boolean;

  passportOpen: boolean;

  guardianOpen: boolean;

  userMenuOpen: boolean;

  setActiveItem: (value?: string) => void;

  setOpenedMegaMenu: (value?: string) => void;

  setMobileOpen: (value: boolean) => void;

  setSearchOpen: (value: boolean) => void;

  setSearchQuery: (value: string) => void;

  setNotificationsOpen: (value: boolean) => void;

  setPassportOpen: (value: boolean) => void;

  setGuardianOpen: (value: boolean) => void;

  setUserMenuOpen: (value: boolean) => void;

  closeAll: () => void;
}

export const NavbarContext = createContext<
  NavbarContextState | undefined
>(undefined);

NavbarContext.displayName = "NavbarContext";

interface NavbarProviderProps {
  children: ReactNode;
}

export function NavbarProvider({
  children,
}: NavbarProviderProps) {
  const [activeItem, setActiveItem] = useState<
    string | undefined
  >();

  const [openedMegaMenu, setOpenedMegaMenu] =
    useState<string | undefined>();

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [searchOpen, setSearchOpen] =
    useState(false);

  const [searchQuery, setSearchQuery] = useState("");

  const [
    notificationsOpen,
    setNotificationsOpen,
  ] = useState(false);

  const [passportOpen, setPassportOpen] =
    useState(false);

  const [guardianOpen, setGuardianOpen] =
    useState(false);

  const [userMenuOpen, setUserMenuOpen] =
    useState(false);

  const closeAll = useCallback(() => {
    setOpenedMegaMenu(undefined);

    setSearchOpen(false);

    setNotificationsOpen(false);

    setPassportOpen(false);

    setGuardianOpen(false);

    setUserMenuOpen(false);

    setMobileOpen(false);
  }, []);

  const value = useMemo<NavbarContextState>(
    () => ({
      activeItem,

      openedMegaMenu,

      mobileOpen,

      searchOpen,

      searchQuery,

      notificationsOpen,

      passportOpen,

      guardianOpen,

      userMenuOpen,

      setActiveItem,

      setOpenedMegaMenu,

      setMobileOpen,

      setSearchOpen,

      setSearchQuery,

      setNotificationsOpen,

      setPassportOpen,

      setGuardianOpen,

      setUserMenuOpen,

      closeAll,
    }),
    [
      activeItem,
      openedMegaMenu,
      mobileOpen,
      searchOpen,
      searchQuery,
      notificationsOpen,
      passportOpen,
      guardianOpen,
      userMenuOpen,
      closeAll,
    ],
  );

  return (
    <NavbarContext.Provider value={value}>
      {children}
    </NavbarContext.Provider>
  );
}
