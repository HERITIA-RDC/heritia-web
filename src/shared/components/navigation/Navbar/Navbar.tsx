import { useLayoutEffect, useRef } from "react";
import { cn } from "@/shared/utils/cn";

import { NavbarCenter } from "./NavbarCenter";
import { NavbarLeft } from "./NavbarLeft";
import { NavbarRight } from "./NavbarRight";
import { SearchOverlay } from "./Search";
import { LogoutConfirmationProvider } from "@/shared/auth";

interface NavbarProps {
  className?: string;
}

export function Navbar({ className }: NavbarProps) {
  const navbarRef = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const element = navbarRef.current;
    if (!element) return;
    const measure = () =>
      document.documentElement.style.setProperty(
        "--heritia-navbar-height",
        `${element.getBoundingClientRect().height}px`,
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--heritia-navbar-height");
    };
  }, []);
  return (
    <LogoutConfirmationProvider>
      <header
        ref={navbarRef}
        className={cn(
          "sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-xl",
          className,
        )}
      >
        <div
          className="mx-auto flex h-20 w-full max-w-7xl min-w-0 items-center gap-3 px-4 sm:gap-5 sm:px-6 lg:px-8"
        >
          <NavbarLeft />

          <NavbarCenter />

          <NavbarRight />
        </div>
      </header>

      <SearchOverlay />
    </LogoutConfirmationProvider>
  );
}
