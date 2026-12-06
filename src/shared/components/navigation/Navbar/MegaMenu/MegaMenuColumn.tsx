import { MegaMenuSection } from "./MegaMenuSection";

import type { NavbarMegaMenuColumn } from "../config/config.types";

interface MegaMenuColumnProps {
  column: NavbarMegaMenuColumn;
}

export function MegaMenuColumn({
  column,
}: MegaMenuColumnProps) {
  return (
    <div
      className="
        flex
        min-w-60
        flex-col
        gap-5

        border-r
        border-slate-200

        pr-6

        last:border-r-0
        last:pr-0
      "
    >
      {column.sections.map((section) => (
        <MegaMenuSection
          key={section.id}
          section={section}
        />
      ))}
    </div>
  );
}