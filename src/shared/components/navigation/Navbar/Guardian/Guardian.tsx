import { GuardianAvatar } from "@/features/guardian/components/GuardianAvatar";
import { cn } from "@/shared/utils/cn";

interface GuardianProps {
  online?: boolean;
  unreadMessages?: number;
  isThinking?: boolean;
  className?: string;
  onClick?: () => void;
  compact?: boolean;
}

/** One uninterrupted portrait is used in every navbar state. */
export function Guardian({
  online = false,
  unreadMessages = 0,
  isThinking = false,
  className,
  onClick,
  compact = false,
}: GuardianProps) {
  const status = [
    unreadMessages > 0 ? `${unreadMessages} messages non lus` : null,
    isThinking ? "en train de répondre" : null,
    online ? "en ligne" : null,
  ].filter(Boolean).join(", ");

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Ouvrir le Gardien de la Mémoire${status ? `, ${status}` : ""}`}
      title="Gardien de la Mémoire"
      className={cn(
        "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full text-[var(--heritia-blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--heritia-green)]",
        compact ? "w-11" : "px-1",
        className,
      )}
    >
      <GuardianAvatar className="h-10 w-10" />
      {!compact && <span className="pr-2 text-sm font-semibold">Gardien</span>}
    </button>
  );
}
