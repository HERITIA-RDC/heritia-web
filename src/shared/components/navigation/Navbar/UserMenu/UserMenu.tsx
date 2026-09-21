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

              shadow-sm

              transition-all
              duration-200

              hover:border-slate-300
              hover:bg-slate-50
              hover:shadow-md

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-emerald-500
            `,
            compact
              ? `
                h-10
                w-10
                justify-center
                px-0
              `
              : `
                h-11
                gap-3
                px-3
              `,
            className,
          )}
        >
          <div
            className="
              flex
              h-8
              w-8
              shrink-0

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
                className="
                  h-full
                  w-full
                  object-cover
                "
              />
            ) : (
              <User
                className="
                  h-5
                  w-5
                  text-emerald-700
                "
              />
            )}
          </div>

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
