import { Link } from "react-router-dom";

import { MegaMenuItem } from "./MegaMenuItem";

import type {
  NavbarMegaMenuFooter,
  NavbarMegaMenuSection,
} from "../config/config.types";

interface MegaMenuSectionProps {
  section?: NavbarMegaMenuSection;

  footer?: NavbarMegaMenuFooter;
}

export function MegaMenuSection({
  section,
  footer,
}: MegaMenuSectionProps) {
  if (footer) {
    return (
      <Link
        to={footer.href}
        className="
          text-sm
          font-semibold

          text-emerald-700

          transition-colors

          hover:text-emerald-800
        "
      >
        {footer.label} →
      </Link>
    );
  }

  if (!section) return null;

  return (
    <section>
      <h3
        className="
          mb-4

          text-xs
          font-bold

          uppercase
          tracking-widest

          text-slate-400
        "
      >
        {section.title}
      </h3>

      <div className="flex flex-col gap-2">
        {section.items.map((item) => (
          <MegaMenuItem
            key={item.id}
            item={item}
          />
        ))}
      </div>
    </section>
  );
}