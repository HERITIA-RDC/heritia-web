import { LogIn } from "lucide-react";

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
      leftIcon={<LogIn size={18} />}
      onClick={onClick}
      className={cn("shrink-0", className)}
    >
      Se connecter
    </Button>
  );
}
