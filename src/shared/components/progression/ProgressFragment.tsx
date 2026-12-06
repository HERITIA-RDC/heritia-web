import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LockKeyhole, LockKeyholeOpen } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { heritiaMotion } from "@/shared/motion/heritiaMotion";
import { cn } from "@/shared/utils/cn";

export type FragmentState = "locked" | "unlocking" | "unlocked";
export type FragmentSize = "sm" | "md" | "lg";

const sizeStyles: Record<
  FragmentSize,
  { shell: string; core: string; icon: string }
> = {
  sm: {
    shell: "h-16 w-16",
    core: "h-10 w-10",
    icon: "h-4 w-4",
  },
  md: {
    shell: "h-20 w-20",
    core: "h-12 w-12",
    icon: "h-5 w-5",
  },
  lg: {
    shell: "h-24 w-24",
    core: "h-14 w-14",
    icon: "h-6 w-6",
  },
};

const defaultLabels: Record<FragmentState, string> = {
  locked: "Fragment verrouillé",
  unlocking: "Mémoire en révélation",
  unlocked: "Fragment déverrouillé",
};

export function ProgressFragment({
  state,
  size = "md",
  label,
  onAnimationComplete,
}: {
  state: FragmentState;
  size?: FragmentSize;
  label?: string;
  onAnimationComplete?: () => void;
}) {
  const reducedMotion = useReducedMotion();
  const unlocked = state === "unlocked";
  const unlocking = state === "unlocking";
  const styles = sizeStyles[size];
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touchLabelVisible, setTouchLabelVisible] = useState(false);
  const hideTimer = useRef<number | undefined>(undefined);
  const accessibleLabel = label ?? defaultLabels[state];
  const labelVisible = hovered || focused || touchLabelVisible;
  const timingOffset =
    [...accessibleLabel].reduce(
      (total, character) => total + character.charCodeAt(0),
      0,
    ) % 6;

  useEffect(
    () => () => {
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
    },
    [],
  );

  function revealTemporarily(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    setTouchLabelVisible(true);
    hideTimer.current = window.setTimeout(
      () => setTouchLabelVisible(false),
      2200,
    );
  }

  return (
    <button
      type="button"
      aria-label={accessibleLabel}
      className="pointer-events-auto relative flex items-center justify-center rounded-full text-center outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-4"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(event) =>
        setFocused(event.currentTarget.matches(":focus-visible"))
      }
      onBlur={() => setFocused(false)}
      onClick={revealTemporarily}
    >
      <motion.div
        className="relative isolate flex items-center justify-center rounded-full"
        animate={
          reducedMotion
            ? unlocking
              ? { opacity: 1 }
              : undefined
            : unlocking
              ? { scale: [1, 1.08, 1], y: [0, -3, 0] }
              : undefined
        }
        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                duration: heritiaMotion.duration.medium,
                ease: heritiaMotion.ease.calm,
              }
        }
        onAnimationComplete={
          state === "unlocking" ? onAnimationComplete : undefined
        }
      >
        <motion.div
          className={cn(
            "relative isolate flex items-center justify-center rounded-full will-change-transform",
            styles.shell,
          )}
          animate={
            reducedMotion || unlocking
              ? undefined
              : { scale: [1, 1.035, 1], y: [0, -2.5, 0] }
          }
          transition={{
            duration: 4.6 + timingOffset * 0.12,
            delay: timingOffset * 0.11,
            repeat: Infinity,
            ease: heritiaMotion.ease.ambient,
          }}
        >
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-0 rounded-full blur-xl transition-colors duration-500",
              unlocked || unlocking
                ? "bg-emerald-500/15"
                : "bg-[var(--heritia-memory-accent)]/12",
            )}
          />
          <motion.span
            aria-hidden="true"
            className={cn(
              "absolute inset-0 rounded-full border border-dashed",
              unlocked || unlocking
                ? "border-emerald-500/55"
                : "border-[var(--heritia-memory-line)]",
            )}
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{
              duration: unlocking ? 1.2 : heritiaMotion.duration.ambient,
              repeat: Infinity,
              ease: heritiaMotion.ease.linear,
            }}
          />
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-2 rounded-full border",
              unlocked || unlocking
                ? "border-emerald-300/70 bg-emerald-100/20 backdrop-blur-[2px]"
                : "border-[var(--heritia-memory-line)]/80 bg-[color-mix(in_srgb,var(--heritia-memory-wash)_28%,transparent)] backdrop-blur-[2px]",
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full shadow-[0_0_12px_currentColor]",
              unlocked || unlocking
                ? "bg-emerald-500 text-emerald-500"
                : "bg-[var(--heritia-memory-accent)] text-[var(--heritia-memory-accent)]",
            )}
          />
          <motion.span
            className={cn(
              "relative flex items-center justify-center rounded-full border-2 backdrop-blur-[2px] transition-colors duration-500",
              styles.core,
              unlocked || unlocking
                ? "border-emerald-300/90 bg-emerald-800/45 text-white shadow-[inset_0_0_14px_rgba(255,255,255,.12),0_0_18px_rgba(16,185,129,.22)]"
                : "border-[var(--heritia-memory-line)]/90 bg-[color-mix(in_srgb,var(--heritia-memory-ink)_42%,transparent)] text-white shadow-[inset_0_0_14px_rgba(255,255,255,.1),0_0_18px_rgba(143,61,50,.2)]",
            )}
            animate={
              reducedMotion
                ? undefined
                : unlocking
                  ? { rotate: [0, -8, 8, 0] }
                  : undefined
            }
          >
            <AnimatePresence mode="wait" initial={false}>
              {unlocked || unlocking ? (
                <motion.span
                  key="open"
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, scale: 0.65, rotate: -18 }
                  }
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                >
                  <LockKeyholeOpen
                    className={styles.icon}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </motion.span>
              ) : (
                <motion.span
                  key="closed"
                  initial={false}
                  animate={{ opacity: 1 }}
                >
                  <LockKeyhole
                    className={styles.icon}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.span>
        </motion.div>
      </motion.div>
      <AnimatePresence>
        {labelVisible && (
          <motion.span
            initial={reducedMotion ? false : { opacity: 0, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -2 }}
            transition={{ duration: heritiaMotion.duration.short }}
            className={cn(
              "pointer-events-none absolute left-1/2 top-full z-30 mt-1.5 w-max -translate-x-1/2 rounded-full border bg-white/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[.14em] shadow-sm",
              unlocked || unlocking
                ? "border-emerald-200 text-emerald-800"
                : "border-[var(--heritia-memory-line)] text-[var(--heritia-memory-ink)]",
            )}
          >
            {accessibleLabel}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export function FragmentFrame({
  state,
  size = "md",
  label,
  children,
  className,
  onAnimationComplete,
}: {
  state: FragmentState;
  size?: FragmentSize;
  label?: string;
  children: ReactNode;
  className?: string;
  onAnimationComplete?: () => void;
}) {
  return (
    <div className={cn("relative isolate min-w-0", className)}>
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-colors duration-500",
          state === "locked" && "bg-white/10",
        )}
      />
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <ProgressFragment
          state={state}
          size={size}
          label={label}
          onAnimationComplete={onAnimationComplete}
        />
      </div>
      <div
        className={cn(
          "transition-[filter,opacity] duration-500",
          state === "locked" && "opacity-80 saturate-[.72]",
        )}
      >
        {children}
      </div>
    </div>
  );
}
