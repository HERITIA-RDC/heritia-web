import { cn } from "@/shared/utils/cn";

import { NavbarProvider } from "./navbar.context";

import { NavbarCenter } from "./NavbarCenter";
import { NavbarLeft } from "./NavbarLeft";
import { NavbarRight } from "./NavbarRight";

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

            h-20

            max-w-screen-2xl

            items-center

            justify-between

            px-6
          "
        >
          <NavbarLeft />

          <NavbarCenter />

          <NavbarRight />
        </div>
      </header>
    </NavbarProvider>
  );
}