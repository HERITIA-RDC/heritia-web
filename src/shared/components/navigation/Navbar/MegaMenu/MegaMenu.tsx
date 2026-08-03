import { cn } from "@/shared/utils/cn";

import { MegaMenuSection } from "./MegaMenuSection";

import type {
  MegaMenuCardProps,
} from "./MegaMenuCard";

import type {
  MegaMenuColumnProps,
} from "./MegaMenuColumn";

export interface MegaMenuProps {
  columns: MegaMenuColumnProps[];

  card?: MegaMenuCardProps;

  className?: string;
}

/**
 * Conteneur principal du MegaMenu.
 *
 * Il assemble les différentes sections et
 * applique le style général.
 */
export function MegaMenu({
  columns,
  card,
  className,
}: MegaMenuProps) {
  return (
    <div
      className={cn(
        `
        w-full

        rounded-[32px]

        border
        border-slate-200

        bg-white

        p-8

        shadow-2xl

        backdrop-blur-xl
        `,
        className,
      )}
    >
      <MegaMenuSection
        columns={columns}
        card={card}
      />
    </div>
  );
}