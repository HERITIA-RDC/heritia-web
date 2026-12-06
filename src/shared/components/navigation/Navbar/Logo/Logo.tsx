import { Link } from "react-router-dom";
import { LogoMark, type LogoVariant } from "@/shared/components/brand/LogoMark";
import { cn } from "@/shared/utils/cn";

interface LogoProps {
  href?: string;

  title?: string;

  subtitle?: string;

  compact?: boolean;

  variant?: LogoVariant;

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
  variant = "default",
  className,
}: LogoProps) {
  const content = (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg">
        <LogoMark variant={variant} className="h-full w-full" />
      </div>

      {!compact && (
        <div className="hidden flex-col leading-none sm:flex">
          <span className={cn("text-base font-extrabold leading-none tracking-tight", variant === "white" ? "text-white" : "text-slate-900")}>
            {title}
          </span>

          <span className={cn("mt-1 text-[10px] font-semibold uppercase tracking-wider", variant === "white" ? "text-white/70" : "text-slate-500")}>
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
