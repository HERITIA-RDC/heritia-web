import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import {
  ChevronDown,
} from "lucide-react";

import { Avatar } from "@/shared/components/ui/Avatar";
import { Button } from "@/shared/components/ui/Button";
import { cn } from "@/shared/utils/cn";

import { UserMenuDropdown } from "./UserMenuDropdown";

interface UserMenuProps {
  name?: string;

  role?: string;

  avatar?: string;

  compact?: boolean;

  className?: string;
}

/**
 * Bouton du menu utilisateur.
 */
export function UserMenu({
  name = "Invité",
  role = "Visiteur",
  avatar,
  compact = false,
  className,
}: UserMenuProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button
          variant="ghost"
          rounded="pill"
          aria-label={`Menu utilisateur : ${name}`}
          className={cn(
            `
              shrink-0

              border
              border-slate-200

              bg-white

              transition-all
              duration-200

              hover:border-slate-300
              hover:bg-slate-50

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-emerald-600
            `,
            compact && avatar
              ? `
                h-11
                w-11
                justify-center
                border-0
                bg-transparent
                p-0
                hover:border-transparent
                hover:bg-slate-50
              `
              : compact
                ? `
                h-11
                w-11
                justify-center
                border-transparent
                bg-emerald-800
                px-0
                text-white
                hover:border-transparent
                hover:bg-emerald-900
                `
                : `
                h-11
                gap-3
                px-3
                `,
            className,
          )}
        >
          <Avatar
            src={avatar}
            name={name}
            alt={`Photo de profil de ${name}`}
            size={compact && avatar ? "md" : "sm"}
            shape="circle"
            variant="soft"
            className={cn(
              "shrink-0",
              avatar && "border-0 ring-0 shadow-none",
            )}
          />

          {!compact && (
            <div
              className="
                hidden
                flex-col
                items-start
                leading-tight

                2xl:flex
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
          )}

          {!compact && (
            <ChevronDown
              className="
                hidden
                h-4
                w-4
                text-slate-400

                2xl:block
              "
            />
          )}
        </Button>
      </DropdownMenu.Trigger>

      <UserMenuDropdown />
    </DropdownMenu.Root>
  );
}
