import { cn } from "@/shared/utils/cn";

import { MegaMenuCard } from "./MegaMenuCard";
import { MegaMenuColumn } from "./MegaMenuColumn";

import type { MegaMenuCardProps } from "./MegaMenuCard";
import type { MegaMenuColumnProps } from "./MegaMenuColumn";

export interface MegaMenuSectionProps {
  columns: MegaMenuColumnProps[];

  card?: MegaMenuCardProps;

  className?: string;
}

/**
 * Section complète d'un MegaMenu.
 *
 * Organise les colonnes et la carte premium.
 */
export function MegaMenuSection({
  columns,
  card,
  className,
}: MegaMenuSectionProps) {
  return (
    <section
      className={cn(
        `
        grid
        gap-8

        lg:grid-cols-[1fr_320px]

        xl:grid-cols-[1fr_360px]
        `,
        className,
      )}
    >
      {/* Colonnes */}

      <div
        className="
          grid
          gap-6

          sm:grid-cols-2

          lg:grid-cols-3

          xl:grid-cols-4
        "
      >
        {columns.map((column) => (
          <MegaMenuColumn
            key={column.title}
            {...column}
          />
        ))}
      </div>

      {/* Carte Premium */}

      {card && (
        <aside>
          <MegaMenuCard {...card} />
        </aside>
      )}
    </section>
  );
}