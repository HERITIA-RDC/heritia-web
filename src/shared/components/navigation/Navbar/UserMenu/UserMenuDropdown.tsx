import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import {
  Award,
  BookOpen,
  Compass,
  HelpCircle,
  LogOut,
  Settings,
  User,
} from "lucide-react";

import { cn } from "@/shared/utils/cn";

interface UserMenuDropdownProps {
  className?: string;
}

const menuItems = [
  {
    icon: User,
    label: "Mon profil",
  },
  {
    icon: BookOpen,
    label: "Passeport culturel",
  },
  {
    icon: Award,
    label: "Mes badges",
  },
  {
    icon: Compass,
    label: "Mes expéditions",
  },
  {
    icon: Settings,
    label: "Paramètres",
  },
  {
    icon: HelpCircle,
    label: "Centre d'aide",
  },
];

export function UserMenuDropdown({
  className,
}: UserMenuDropdownProps) {
  return (
    <DropdownMenu.Portal>
      <DropdownMenu.Content
        sideOffset={10}
        align="end"
        className={cn(
          `
          z-50
          w-80

          rounded-3xl

          border
          border-slate-200

          bg-white

          p-2

          shadow-2xl

          animate-in
          fade-in-0
          zoom-in-95

          duration-200
        `,
          className,
        )}
      >
        {/* Header */}

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="font-semibold text-slate-900">
            Hubert Lubula
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Explorateur • Niveau 12
          </p>
        </div>

        <DropdownMenu.Separator className="my-2 h-px bg-slate-200" />

        {menuItems.map(({ icon: Icon, label }) => (
          <DropdownMenu.Item
            key={label}
            className="
              flex
              cursor-pointer
              items-center
              gap-3

              rounded-xl

              px-3
              py-3

              outline-none

              transition-colors

              hover:bg-slate-100

              focus:bg-slate-100
            "
          >
            <Icon
              size={18}
              className="text-slate-500"
            />

            <span className="text-sm font-medium">
              {label}
            </span>
          </DropdownMenu.Item>
        ))}

        <DropdownMenu.Separator className="my-2 h-px bg-slate-200" />

        <DropdownMenu.Item
          className="
            flex
            cursor-pointer
            items-center
            gap-3

            rounded-xl

            px-3
            py-3

            text-red-600

            outline-none

            hover:bg-red-50

            focus:bg-red-50
          "
        >
          <LogOut size={18} />

          <span className="font-medium">
            Déconnexion
          </span>
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Portal>
  );
}