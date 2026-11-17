import { Link } from "react-router-dom";
import jeu from "@/assets/images/logo-Herita2.png";
import { cn } from "@/shared/utils/cn";

interface LogoProps {
  href?: string;

  logo?: string;

  icon?: React.ReactNode;

  title?: string;

  subtitle?: string;

  compact?: boolean;

  className?: string;
}

/**
 * Logo officiel HERITIA.
 */
export function Logo({
  href = "/",
  title = "HERITIA",
  subtitle = "Le Jeu de la Mémoire",
  compact = false,
  className,
}: LogoProps) {
  const content = (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl">
        <img
          src={jeu}
          alt={title}
          className="h-full w-full rounded-xl object-contain"
        />
      </div>

      {!compact && (
        <div className="hidden flex-col leading-none sm:flex">
          <span className="text-lg font-bold leading-none tracking-wide text-emerald-700">
            {title}
          </span>

          <span className="mt-1 text-xs text-slate-500">
            {subtitle}
          </span>
        </div>
      )}
    </div>
  );

  return (
    <Link
      to={href}
      className="shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
      aria-label={title}
    >
      {content}
    </Link>
  );
}
