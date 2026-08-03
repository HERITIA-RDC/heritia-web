import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Info,
  XCircle,
} from "lucide-react";

import { Badge } from "../Badge";
import type { BadgeProps } from "../badge.types";

export interface StatusBadgeProps extends BadgeProps {
  status?: "success" | "warning" | "danger" | "info" | "pending";
}

/**
 * Badge représentant un état.
 */
export function StatusBadge({
  status = "info",
  children,
  ...props
}: StatusBadgeProps) {
  const config = {
    success: {
      variant: "success" as const,
      icon: <CheckCircle2 size={14} />,
    },
    warning: {
      variant: "warning" as const,
      icon: <AlertTriangle size={14} />,
    },
    danger: {
      variant: "danger" as const,
      icon: <XCircle size={14} />,
    },
    info: {
      variant: "community" as const,
      icon: <Info size={14} />,
    },
    pending: {
      variant: "history" as const,
      icon: <Clock3 size={14} />,
    },
  };

  return (
    <Badge
      variant={config[status].variant}
      leftIcon={config[status].icon}
      {...props}
    >
      {children}
    </Badge>
  );
}