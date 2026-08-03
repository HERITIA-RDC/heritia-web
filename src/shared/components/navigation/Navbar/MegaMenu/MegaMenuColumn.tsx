import { cn } from "@/shared/utils/cn";

import { MegaMenuItem } from "./MegaMenuItem";

import type { MegaMenuItemProps } from "./MegaMenuItem";

export interface MegaMenuColumnProps {
  title?: string;

  items: MegaMenuItemProps[];

  className?: string;
}

/**
 * Colonne d'un MegaMenu.
 *
 * Affiche une série de MegaMenuItem.
 */
export function MegaMenuColumn({
  title,
  items,
  className,
}: MegaMenuColumnProps) {
  return (
    <div
      className={cn(
        `
        flex
        min-w-0
        flex-1
        flex-col
        `,
        className,
      )}
    >
      {title && (
        <h3
          className="
            mb-4

            px-3

            text-xs

            font-bold

            uppercase

            tracking-widest

            text-slate-500
          "
        >
          {title}
        </h3>
      )}

      <div
        className="
          flex
          flex-col
          gap-1
        "
      >
        {items.map((item) => (
          <MegaMenuItem
            key={item.href}
            {...item}
          />
        ))}
      </div>
    </div>
  );
}