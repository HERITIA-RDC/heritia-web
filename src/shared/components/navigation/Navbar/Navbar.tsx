import { cn } from "@/shared/utils/cn";

import { NavbarProvider } from "./navbar.context";

import { NavbarCenter } from "./NavbarCenter";
import { NavbarLeft } from "./NavbarLeft";
import { NavbarRight } from "./NavbarRight";
import { SearchOverlay } from "./Search";

interface NavbarProps {
  className?: string;
}

export function Navbar({
  className,
}: NavbarProps) {
  return (
    <NavbarProvider>
      <header
        className={cn(
          `
          sticky
          top-0
          z-50

          w-full

          border-b
          border-slate-200

          bg-white/80

          backdrop-blur-xl
          `,
          className,
        )}
      >
        <div
  className="
    mx-auto

    flex
    min-w-0
    w-full

    h-20

    max-w-screen-2xl

    items-center
    justify-between

    gap-2

    px-3
    sm:gap-4
    sm:px-5
    lg:px-6
    xl:px-8
    2xl:px-10
  "
>
  <NavbarLeft />

  <NavbarCenter />

  <NavbarRight />
</div>
      </header>

      <SearchOverlay />
    </NavbarProvider>
  );
}
