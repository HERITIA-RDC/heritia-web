import { ArrowRight } from "lucide-react";

import { Button } from "@/shared/components/ui/Button";

interface GetStartedButtonProps {
  loading?: boolean;
  onClick?: () => void;
}

export function GetStartedButton({
  loading = false,
  onClick,
}: GetStartedButtonProps) {
  return (
    <Button
      rounded="pill"
      loading={loading}
      rightIcon={<ArrowRight size={18} />}
      onClick={onClick}
    >
      Commencer
    </Button>
  );
}