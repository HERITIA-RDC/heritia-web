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
  /*
   * Footer du MegaMenu
   */
  if (footer) {
    return (
      <Link
        to={footer.href}
        className="
          inline-flex
          items-center

          text-sm
          font-semibold

          text-emerald-700

          transition-colors
          duration-200

          hover:text-emerald-800

          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-emerald-500
          focus-visible:ring-offset-2
        "
      >
        {footer.label}
        <span className="ml-1">→</span>
      </Link>
    );
  }

  /*
   * Aucun contenu
   */
  if (!section) {
    return null;
  }

  return (
    <section
      className="
        min-w-0
      "
    >
      {/* Section title */}
      <h3
        className="
          mb-4

          text-xs
          font-bold

          uppercase
          tracking-widest

          text-emerald-700

          transition-colors
          duration-200
        "
      >
        {section.title}
      </h3>

      {/* Section items */}
      <div
        className="
          flex
          flex-col
          gap-2
        "
      >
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