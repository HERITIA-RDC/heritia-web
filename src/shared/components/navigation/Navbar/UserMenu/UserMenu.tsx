import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import {
  ChevronDown,
  User,
} from "lucide-react";

import { Button } from "@/shared/components/ui/Button";
import { cn } from "@/shared/utils/cn";

import { UserMenuDropdown } from "./UserMenuDropdown";

interface UserMenuProps {
  name?: string;

  role?: string;

  avatar?: string;

  className?: string;
}

/**
 * Bouton du menu utilisateur.
 */
export function UserMenu({
  name = "Invité",
  role = "Visiteur",
  avatar,
  className,
}: UserMenuProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button
          variant="ghost"
          rounded="pill"
          className={cn(
            `
            h-11
            gap-3
            border
            border-slate-200
            bg-white
            px-3
            shadow-sm
            transition-all
            duration-200

            hover:border-slate-300
            hover:bg-slate-50
            hover:shadow-md
          `,
            className,
          )}
        >
          <div
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              overflow-hidden
              rounded-full
              bg-emerald-100
            "
          >
            {avatar ? (
              <img
                src={avatar}
                alt={name}
                className="h-full w-full object-cover"
              />
            ) : (
              <User
                className="h-4 w-4 text-emerald-700"
              />
            )}
          </div>

          <div
            className="
              hidden
              flex-col
              items-start
              leading-tight
              lg:flex
            "
          >
            <span
              className="
                text-sm
                font-semibold
                text-slate-900
              "
            >
              {name}
            </span>

            <span
              className="
                text-xs
                text-slate-500
              "
            >
              {role}
            </span>
          </div>

          <ChevronDown
            className="
              h-4
              w-4
              text-slate-400
            "
          />
        </Button>
      </DropdownMenu.Trigger>

      <UserMenuDropdown />
    </DropdownMenu.Root>
  );
}