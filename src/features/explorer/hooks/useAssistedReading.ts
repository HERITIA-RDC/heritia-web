import { useEffect, useRef, useState } from "react";

export type AssistedReadingStatus =
  "idle" | "preparing" | "reading" | "paused" | "completed" | "error";

// Le navigateur fournit une vraie lecture vocale. Ce hook isole son moteur
// pour qu'une autre implémentation puisse le remplacer sans modifier l'UI.
export function useAssistedReading(text: string) {
  const [status, setStatus] = useState<AssistedReadingStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const available =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    "SpeechSynthesisUtterance" in window;

  useEffect(() => {
    return () => {
      utteranceRef.current = null;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, [text]);

  function start() {
    if (!available || !text.trim()) {
      setStatus("error");
      setError("La lecture vocale n’est pas disponible dans ce navigateur.");
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "fr-FR";
    utterance.rate = 0.95;
    utterance.onstart = () => {
      if (utteranceRef.current === utterance) setStatus("reading");
    };
    utterance.onend = () => {
      if (utteranceRef.current === utterance) {
        utteranceRef.current = null;
        setStatus("completed");
      }
    };
    utterance.onerror = (event) => {
      if (utteranceRef.current !== utterance) return;
      utteranceRef.current = null;
      if (event.error === "interrupted" || event.error === "canceled") return;
      setError("La lecture vocale a été interrompue. Réessayez.");
      setStatus("error");
    };
    utteranceRef.current = utterance;
    setError(null);
    setStatus("preparing");
    window.speechSynthesis.speak(utterance);
  }

  function pause() {
    if (status !== "reading" || !utteranceRef.current) return;
    window.speechSynthesis.pause();
    setStatus("paused");
  }

  function resume() {
    if (status !== "paused" || !utteranceRef.current) return;
    window.speechSynthesis.resume();
    setStatus("reading");
  }

  function stop() {
    utteranceRef.current = null;
    if (available) window.speechSynthesis.cancel();
    setError(null);
    setStatus("idle");
  }

  return { status, error, available, start, pause, resume, stop };
}
