import { Button } from "@/shared/components/ui/Button";
import { cn } from "@/shared/utils/cn";

interface GetStartedButtonProps {
  loading?: boolean;
  onClick?: () => void;
  className?: string;
}

export function GetStartedButton({
  loading = false,
  onClick,
  className,
}: GetStartedButtonProps) {
  return (
    <Button
      rounded="pill"
      loading={loading}
      onClick={onClick}
      className={cn(
        "h-11 shrink-0 rounded-full bg-[var(--heritia-green)] px-4 text-xs font-semibold text-white shadow-none transition-colors hover:bg-emerald-800",
        className,
      )}
    >
      Commencer
    </Button>
  );
}
