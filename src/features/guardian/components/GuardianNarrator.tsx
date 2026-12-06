import { useState } from "react";
import { useAssistedReading } from "@/features/explorer/hooks/useAssistedReading";
import type {
  GuardianNarrationState,
  GuardianReading,
} from "../types/guardian.types";
import { GuardianAvatar } from "./GuardianAvatar";

// Text narration works independently of the optional browser speech adapter.
export function GuardianNarrator({ reading }: { reading: GuardianReading }) {
  const [status, setStatus] = useState<GuardianNarrationState>("idle");
  const [step, setStep] = useState(0);
  const [audio, setAudio] = useState(false);
  const passages = reading.text.split(/\n\s*\n/).filter(Boolean);
  const voice = useAssistedReading(passages[step] ?? reading.text);
  const button =
    "min-h-11 rounded-full border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-50";
  return (
    <section aria-label="Lecture accompagnée" className="space-y-5">
      <div className="flex items-center gap-3">
        <GuardianAvatar className="h-12 w-12" />
        <div>
          <h3 className="font-semibold text-[var(--heritia-blue)]">Lire ensemble</h3>
          <p className="text-xs text-slate-600">
            {reading.kind === "orientation"
              ? "Présentation du thème"
              : reading.narrativeKind === "oral-tradition"
                ? "Tradition orale"
                : reading.kind === "narrative"
                  ? "Récit"
                  : "Contenu documenté"}
          </p>
        </div>
      </div>
      <h4 className="text-xl font-semibold text-slate-900">{reading.title}</h4>
      <label className="flex items-center gap-2 text-sm text-slate-700">
        <input
          type="checkbox"
          checked={audio}
          disabled={!voice.available}
          onChange={(event) => {
            setAudio(event.target.checked);
            voice.stop();
          }}
          className="accent-emerald-800"
        />{" "}
        Ajouter la voix{" "}
        {voice.available ? "" : "(indisponible dans ce navigateur)"}
      </label>
      {status === "idle" ? (
        <p className="text-sm leading-7 text-slate-600">
          Parcourez le texte à votre rythme, passage par passage.
        </p>
      ) : (
        <p className="whitespace-pre-line rounded-2xl border-l-2 border-emerald-700 bg-emerald-50/50 p-5 text-sm leading-8 text-slate-800">
          {passages[step]}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {(status === "idle" || status === "completed") && (
          <button
            className={button}
            onClick={() => {
              voice.stop();
              setStep(0);
              setStatus("reading");
            }}
          >
            Commencer
          </button>
        )}
        {status === "reading" && (
          <button
            className={button}
            onClick={() => {
              voice.pause();
              setStatus("paused");
            }}
          >
            Pause
          </button>
        )}
        {status === "paused" && (
          <button
            className={button}
            onClick={() => {
              voice.resume();
              setStatus("reading");
            }}
          >
            Continuer
          </button>
        )}
        {status === "reading" && (
          <button
            className={button}
            onClick={() => {
              voice.stop();
              if (step + 1 < passages.length) setStep(step + 1);
              else setStatus("completed");
            }}
          >
            {step + 1 < passages.length ? "Passage suivant" : "Terminer"}
          </button>
        )}
        {audio && status === "reading" && (
          <button
            className={button}
            onClick={voice.start}
            disabled={
              voice.status === "reading" || voice.status === "preparing"
            }
          >
            Écouter ce passage
          </button>
        )}
        {status !== "idle" && (
          <button
            className={button}
            onClick={() => {
              voice.stop();
              setStep(0);
              setStatus("idle");
            }}
          >
            Arrêter
          </button>
        )}
      </div>
      <p role="status" className="text-xs leading-5 text-slate-600">
        {voice.error ??
          (voice.status === "preparing"
            ? "Préparation de la voix…"
            : status === "completed"
              ? "Lecture terminée."
              : status === "paused"
                ? "Lecture en pause."
                : status === "reading"
                  ? `Passage ${step + 1} sur ${passages.length}`
                  : "Prêt pour la lecture.")}
      </p>
      {reading.kind === "orientation" && (
        <p className="text-xs leading-6 text-slate-500">
          Ce texte présente un thème de navigation. Ce n’est pas encore un récit
          historique documenté.
        </p>
      )}
    </section>
  );
}
