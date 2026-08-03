import { Link } from "react-router-dom";
import jeu from "@/assets/images/logo.png";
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
    <div
      className={cn(
        "flex items-center gap-3",
        className,
      )}
    >
      <div
  className="
    flex
    h-10
    w-10
    items-center
    justify-center
    overflow-hidden
    rounded-xl
    bg-white
    shadow-sm
  "
>
  <img
    src={jeu}
    alt={title}
    className="h-full w-full object-contain"
  />
</div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="text-lg font-bold tracking-wide text-emerald-700">
            {title}
          </span>

          <span className="text-xs text-slate-500">
            {subtitle}
          </span>
        </div>
      )}
    </div>
  );

  return (
    <Link
      to={href}
      className="shrink-0"
      aria-label={title}
    >
      {content}
    </Link>
  );
}