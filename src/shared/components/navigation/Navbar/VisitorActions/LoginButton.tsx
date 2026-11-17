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
        "h-11 shrink-0 border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50",
        className,
      )}
    >
      Se connecter
    </Button>
  );
}
