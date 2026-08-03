import { LogIn } from "lucide-react";

import { Button } from "@/shared/components/ui/Button";

interface LoginButtonProps {
  loading?: boolean;
  onClick?: () => void;
}

export function LoginButton({
  loading = false,
  onClick,
}: LoginButtonProps) {
  return (
    <Button
      variant="ghost"
      rounded="pill"
      loading={loading}
      leftIcon={<LogIn size={18} />}
      onClick={onClick}
    >
      Se connecter
    </Button>
  );
}