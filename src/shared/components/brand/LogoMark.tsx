import originalLogo from "@/assets/images/logo-Herita2.png";
import whiteLogo from "@/assets/images/logo-Herita-blanc.ico";
import { cn } from "@/shared/utils/cn";

export type LogoVariant = "default" | "white";

export function LogoMark({
  variant = "default",
  alt = "",
  className,
}: {
  variant?: LogoVariant;
  alt?: string;
  className?: string;
}) {
  return (
    <img
      src={variant === "white" ? whiteLogo : originalLogo}
      alt={alt}
      className={cn("object-contain", className)}
    />
  );
}
