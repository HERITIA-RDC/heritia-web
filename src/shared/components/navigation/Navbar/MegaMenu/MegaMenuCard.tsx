import { ArrowRight, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/shared/components/ui/Button";
import { Badge } from "@/shared/components/ui/Badge";
import { cn } from "@/shared/utils/cn";

import type { BadgeProps } from "@/shared/components/ui/Badge";

export interface MegaMenuCardProps {
  title: string;

  description: string;

  href: string;

  image?: string;

  icon?: LucideIcon;

  badge?: string;

  badgeVariant?: BadgeProps["variant"];

  cta?: string;

  className?: string;
}

/**
 * Carte premium affichée dans un MegaMenu.
 */
export function MegaMenuCard({
  title,
  description,
  href,
  image,
  icon: Icon,
  badge,
  badgeVariant = "heritage",
  cta = "Explorer",
  className,
}: MegaMenuCardProps) {
  return (
    <div
      className={cn(
        `
        flex
        h-full
        flex-col

        overflow-hidden

        rounded-3xl

        border
        border-slate-200

        bg-white

        shadow-sm

        transition-all
        duration-300

        hover:shadow-lg
        `,
        className,
      )}
    >
      <div
        className="
          relative
          h-44
          overflow-hidden
          bg-slate-100
        "
      >
        {image ? (
          <img
            src={image}
            alt={title}
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-500
              hover:scale-105
            "
          />
        ) : (
          <div
            className="
              flex
              h-full
              items-center
              justify-center
              bg-linear-to-br
              from-emerald-50
              to-emerald-100
            "
          >
            {Icon && (
              <Icon
                size={42}
                className="text-emerald-700"
              />
            )}
          </div>
        )}

        {badge && (
          <div className="absolute left-4 top-4">
            <Badge
              variant={badgeVariant}
              shape="pill"
            >
              {badge}
            </Badge>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3
          className="
            text-lg
            font-bold
            text-slate-900
          "
        >
          {title}
        </h3>

        <p
          className="
            mt-3
            flex-1
            text-sm
            leading-relaxed
            text-slate-600
          "
        >
          {description}
        </p>

        <Button
          asChild
          className="mt-6 w-full"
        >
          <Link to={href}>
            {cta}

            <ArrowRight
              size={18}
              className="ml-2"
            />
          </Link>
        </Button>
      </div>
    </div>
  );
}