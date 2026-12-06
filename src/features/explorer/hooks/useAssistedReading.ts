import { useEffect, useId, useSyncExternalStore } from "react";
import { useGuardian } from "@/features/guardian/context/GuardianContext";
import type { GuardianNarrationState } from "@/features/guardian/types/guardian.types";

export type AssistedReadingStatus = GuardianNarrationState;
type VoiceState = {
  owner: string | null;
  status: AssistedReadingStatus;
  error: string | null;
};
let state: VoiceState = { owner: null, status: "idle", error: null };
let utterance: SpeechSynthesisUtterance | null = null;
const listeners = new Set<() => void>();
function publish(next: VoiceState) {
  state = next;
  listeners.forEach((listener) => listener());
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
function stopOwner(owner: string) {
  if (state.owner !== owner) return;
  utterance = null;
  if (typeof window !== "undefined" && "speechSynthesis" in window)
    window.speechSynthesis.cancel();
  publish({ owner: null, status: "idle", error: null });
}

// One voice owner across Explorer, Chronology and the Guardian panel. Text narration
// stays independent. Unmounting an idle reader cannot cancel another reader's voice.
export function useAssistedReading(text: string) {
  const id = useId();
  const owner = `${id}:${text}`;
  const { preferences } = useGuardian();
  const snapshot = useSyncExternalStore(
    subscribe,
    () => state,
    () => state,
  );
  const available =
    preferences.narration &&
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    "SpeechSynthesisUtterance" in window;
  useEffect(() => () => stopOwner(owner), [owner]);
  useEffect(() => {
    if (!preferences.narration) stopOwner(owner);
  }, [preferences.narration, owner]);
  const own = snapshot.owner === owner;
  function start() {
    if (!available || !text.trim()) return;
    utterance = null;
    window.speechSynthesis.cancel();
    const next = new SpeechSynthesisUtterance(text);
    utterance = next;
    next.lang = "fr-FR";
    next.rate = 0.95;
    next.onstart = () => {
      if (utterance === next)
        publish({ owner, status: "reading", error: null });
    };
    next.onend = () => {
      if (utterance === next) {
        utterance = null;
        publish({ owner, status: "completed", error: null });
      }
    };
    next.onerror = (event) => {
      if (utterance !== next) return;
      utterance = null;
      publish({
        owner,
        status:
          event.error === "interrupted" || event.error === "canceled"
            ? "idle"
            : "error",
        error:
          event.error === "interrupted" || event.error === "canceled"
            ? null
            : "La lecture vocale a été interrompue. Réessayez.",
      });
    };
    publish({ owner, status: "preparing", error: null });
    window.speechSynthesis.speak(next);
  }
  function pause() {
    if (state.owner === owner && state.status === "reading") {
      window.speechSynthesis.pause();
      publish({ ...state, status: "paused" });
    }
  }
  function resume() {
    if (state.owner === owner && state.status === "paused") {
      window.speechSynthesis.resume();
      publish({ ...state, status: "reading" });
    }
  }
  return {
    status: own ? snapshot.status : ("idle" as AssistedReadingStatus),
    error: own ? snapshot.error : null,
    available,
    start,
    pause,
    resume,
    stop: () => stopOwner(owner),
  };
}
