// MegaMenu/MegaMenuCard.tsx

import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import type { NavbarFeaturedCard } from "../config/config.types";

interface MegaMenuCardProps {
  card: NavbarFeaturedCard;
}

export function MegaMenuCard({
  card,
}: MegaMenuCardProps) {
  const Icon = card.icon;

  return (
    <aside
      className="
        relative

        flex
        min-h-50
        flex-col
        justify-between

        overflow-hidden

        rounded-2xl

        bg-linear-to-br
        from-emerald-700
        via-emerald-600
        to-green-500

        p-8

        text-white
      "
    >
      {/* Glow */}
      <div
        className="
          absolute

          -right-20
          -top-20

          h-56
          w-56

          rounded-full

          bg-white/10

          blur-3xl
        "
      />

      <div
        className="
          absolute

          -bottom-16
          -left-16

          h-48
          w-48

          rounded-full

          bg-white/10

          blur-3xl
        "
      />

      {/* Content */}
      <div className="relative z-10">
        {card.eyebrow && (
          <span
            className="
              inline-flex

              rounded-full

              bg-white/15

              px-3
              py-1

              text-xs
              font-semibold

              uppercase
              tracking-widest
            "
          >
            {card.eyebrow}
          </span>
        )}

        {Icon && (
          <div
            className="
              mt-8

              flex
              h-16
              w-16

              items-center
              justify-center

              rounded-2xl

              bg-white/15

              backdrop-blur-sm
            "
          >
            <Icon className="h-8 w-8" />
          </div>
        )}

        <h3
          className="
            mt-8

            text-3xl
            font-bold
            leading-tight
          "
        >
          {card.title}
        </h3>

        <p
          className="
            mt-5

            text-sm
            leading-7

            text-emerald-50/90
          "
        >
          {card.description}
        </p>
      </div>

      {/* CTA */}
      <div className="relative z-10 mt-10">
        <Link
          to={card.href}
          className="
            inline-flex

            items-center
            gap-3

            rounded-xl

            bg-white

            px-5
            py-3

            text-sm
            font-semibold

            text-emerald-700

            transition-all
            duration-300

            hover:translate-x-1
            hover:shadow-xl
          "
        >
          {card.buttonLabel}

          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </aside>
  );
}