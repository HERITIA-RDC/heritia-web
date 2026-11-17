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
        "h-11 shrink-0 bg-emerald-800 px-4 text-sm font-medium text-white hover:bg-emerald-900",
        className,
      )}
    >
      Commencer
    </Button>
  );
}
