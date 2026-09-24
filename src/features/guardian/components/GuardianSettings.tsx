import { useState } from "react";
import { GuardianAvatar } from "./GuardianAvatar";
import { guardianProfiles } from "../data/guardian-profiles";
import { useGuardian } from "../context/GuardianContext";
import type { GuardianPreferences } from "../types/guardian.types";

const options: {
  key: Exclude<keyof GuardianPreferences, "profileId">;
  label: string;
  description: string;
}[] = [
  {
    key: "suggestions",
    label: "Suggestions contextuelles",
    description: "Des questions liées au sujet que vous explorez.",
  },
  {
    key: "recommendations",
    label: "Pistes de découverte",
    description: "Mettre en avant les connexions disponibles.",
  },
  {
    key: "learningPrompts",
    label: "Questions pour réfléchir",
    description:
      "Une invitation à examiner le contenu, sans interrompre votre lecture.",
  },
  {
    key: "narration",
    label: "Lecture accompagnée",
    description: "Lire avec le Gardien, avec ou sans voix.",
  },
];
export function GuardianSettings() {
  const { preferences, savePreferences } = useGuardian();
  const [draft, setDraft] = useState(preferences);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState(false);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        try {
          savePreferences(draft);
          setError(false);
          setNotice(
            "Votre Gardien vous accompagne désormais avec ces préférences. Enregistré sur cet appareil.",
          );
        } catch {
          setError(true);
          setNotice(
            "L’enregistrement sur cet appareil a échoué. Vérifiez l’espace disponible et réessayez.",
          );
        }
      }}
      className="space-y-7"
    >
      <fieldset>
        <legend className="text-lg font-semibold text-emerald-950">
          Choisissez la présence qui vous accompagne
        </legend>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Une même identité, tout au long de votre parcours.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-5 rounded-3xl bg-gradient-to-b from-emerald-50 to-white p-4 sm:p-6">
          {guardianProfiles.map((profile) => (
            <label
              key={profile.id}
              className="relative flex w-32 cursor-pointer flex-col items-center text-center"
            >
              <input
                type="radio"
                name="guardian-appearance"
                value={profile.id}
                checked={draft.profileId === profile.id}
                disabled={profile.availability !== "available"}
                onChange={() => {
                  setDraft({ ...draft, profileId: profile.id });
                  setNotice("");
                }}
                className="peer sr-only"
              />
              <span className="rounded-full p-2 transition duration-300 peer-checked:bg-white peer-checked:shadow-[0_8px_32px_#04785725] peer-checked:ring-2 peer-checked:ring-emerald-700 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-emerald-700">
                <GuardianAvatar profile={profile} className="h-20 w-20" />
              </span>
              <span className="mt-3 text-sm font-semibold text-slate-900">
                {profile.name}
              </span>
              <span className="mt-1 text-xs leading-5 text-slate-600">
                {profile.description}
              </span>
              <span className="mt-2 text-xs font-semibold text-emerald-800">
                {draft.profileId === profile.id ? "Sélectionné" : "Choisir"}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="divide-y divide-slate-200">
        <legend className="mb-2 font-semibold text-slate-900">
          Votre accompagnement
        </legend>
        {options.map((option) => (
          <label
            key={option.key}
            className="flex cursor-pointer items-start gap-3 py-4"
          >
            <input
              type="checkbox"
              checked={draft[option.key]}
              onChange={(event) => {
                setDraft({ ...draft, [option.key]: event.target.checked });
                setNotice("");
              }}
              className="mt-1 h-5 w-5 shrink-0 accent-emerald-800"
            />
            <span>
              <span className="block text-sm font-semibold text-slate-900">
                {option.label}
              </span>
              <span className="mt-1 block text-xs leading-5 text-slate-600">
                {option.description}
              </span>
            </span>
          </label>
        ))}
      </fieldset>
      <button className="min-h-11 rounded-full bg-emerald-900 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
        Enregistrer mon Gardien
      </button>
      {notice && (
        <p
          role={error ? "alert" : "status"}
          className="text-sm leading-6 text-slate-700"
        >
          {notice}
        </p>
      )}
    </form>
  );
}
