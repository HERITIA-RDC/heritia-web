import { AlertCircle, CheckCircle2, Info, TriangleAlert } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import type { AuthFeedback as AuthFeedbackData } from "../../types";

export interface AuthFeedbackProps extends AuthFeedbackData {
  className?: string;
}

const styles = {
  success: { icon: CheckCircle2, box: "border-emerald-200 bg-emerald-50 text-emerald-900", iconColor: "text-emerald-700" },
  error: { icon: AlertCircle, box: "border-red-200 bg-red-50 text-red-900", iconColor: "text-red-700" },
  warning: { icon: TriangleAlert, box: "border-amber-200 bg-amber-50 text-amber-900", iconColor: "text-amber-700" },
  info: { icon: Info, box: "border-sky-200 bg-sky-50 text-sky-900", iconColor: "text-sky-700" },
} as const;

export function AuthFeedback({ type, title, message, className }: AuthFeedbackProps) {
  const config = styles[type];
  const Icon = config.icon;
  return (
    <div role={type === "error" ? "alert" : "status"} className={cn("flex gap-3 rounded-xl border p-3.5 text-sm", config.box, className)}>
      <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", config.iconColor)} aria-hidden="true" />
      <div className="min-w-0">
        {title && <p className="font-semibold">{title}</p>}
        <p className={title ? "mt-0.5 leading-5" : "leading-5"}>{message}</p>
      </div>
    </div>
  );
}
