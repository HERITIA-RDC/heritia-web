import { cn } from "@/shared/utils/cn";

export interface AuthProgressProps {
  step: number;
  totalSteps: number;
  className?: string;
  showLabel?: boolean;
}

export function AuthProgress({ step, totalSteps, className, showLabel = true }: AuthProgressProps) {
  const total = Math.max(1, Math.floor(totalSteps));
  const current = Math.min(total, Math.max(0, Math.floor(step)));
  const percentage = Math.round((current / total) * 100);
  return (
    <div className={cn("w-full", className)} aria-label={`Étape ${current} sur ${total}`}>
      {showLabel && <div className="mb-2 flex items-center justify-between text-xs font-medium"><span className="text-slate-500">Étape {current} sur {total}</span><span className="text-emerald-700">{percentage}%</span></div>}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-emerald-700 transition-[width] duration-300" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
