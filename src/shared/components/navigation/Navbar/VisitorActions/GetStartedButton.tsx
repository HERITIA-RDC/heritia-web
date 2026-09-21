import { ArrowRight } from "lucide-react";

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
      rightIcon={<ArrowRight size={18} />}
      onClick={onClick}
      className={cn("shrink-0", className)}
    >
      Commencer
    </Button>
  );
}
