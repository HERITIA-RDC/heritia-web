import { AlertDialog } from "@base-ui/react/alert-dialog";
import { AlertTriangle, CircleHelp } from "lucide-react";
import { buttonVariants } from "@/shared/components/ui/Button/buttonVariants";
import { cn } from "@/shared/utils/cn";

export interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirmer",
  cancelLabel = "Annuler",
  destructive = false,
  onOpenChange,
  onConfirm,
}: ConfirmDialogProps) {
  return (
    <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-80 bg-slate-950/45 transition-opacity duration-200 motion-reduce:transition-none data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <AlertDialog.Viewport className="fixed inset-0 z-90 flex items-center justify-center overflow-y-auto p-4 sm:p-6">
          <AlertDialog.Popup className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-sm outline-none transition duration-200 motion-reduce:transition-none data-[ending-style]:translate-y-2 data-[ending-style]:opacity-0 data-[starting-style]:translate-y-2 data-[starting-style]:opacity-0 sm:p-6">
            <span className={cn(
              "flex h-11 w-11 items-center justify-center rounded-xl",
              destructive
                ? "bg-red-50 text-red-700"
                : "bg-emerald-50 text-emerald-700",
            )}>
              {destructive
                ? <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                : <CircleHelp className="h-5 w-5" aria-hidden="true" />}
            </span>
            <AlertDialog.Title className="mt-5 text-xl font-bold tracking-tight text-[var(--heritia-blue)]">
              {title}
            </AlertDialog.Title>
            <AlertDialog.Description className="mt-2 text-sm leading-7 text-slate-600">
              {description}
            </AlertDialog.Description>
            <div className="mt-7 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <AlertDialog.Close
                className={buttonVariants({
                  variant: "ghost",
                  rounded: "pill",
                })}
              >
                {cancelLabel}
              </AlertDialog.Close>
              <AlertDialog.Close
                onClick={onConfirm}
                className={buttonVariants({
                  variant: destructive ? "destructive" : "primary",
                  rounded: "pill",
                })}
              >
                {confirmLabel}
              </AlertDialog.Close>
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Viewport>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
