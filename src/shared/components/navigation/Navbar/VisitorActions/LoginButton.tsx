import { Button } from "@/shared/components/ui/Button";
import { cn } from "@/shared/utils/cn";

interface LoginButtonProps {
  loading?: boolean;
  onClick?: () => void;
  className?: string;
}

export function LoginButton({
  loading = false,
  onClick,
  className,
}: LoginButtonProps) {
  return (
    <Button
      variant="ghost"
      rounded="pill"
      loading={loading}
      onClick={onClick}
      className={cn(
        "h-11 shrink-0 border border-[var(--heritia-blue-line)] bg-white px-3.5 text-xs font-medium text-[var(--heritia-blue)] hover:bg-[var(--heritia-blue-wash)]",
        className,
      )}
    >
      Se connecter
    </Button>
  );
}
