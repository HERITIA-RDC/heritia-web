import { Building2, Check, LoaderCircle, Search } from "lucide-react";
import { useEffect, useId, useState } from "react";

import { useAuth } from "@/shared/auth";
import type {
  InstitutionSummary,
  InstitutionType,
} from "@/shared/auth/auth.types";

interface InstitutionSearchFieldProps {
  type: InstitutionType;
  selected: InstitutionSummary | null;
  onSelect: (institution: InstitutionSummary | null) => void;
  error?: string;
}

export function InstitutionSearchField({
  type,
  selected,
  onSelect,
  error,
}: InstitutionSearchFieldProps) {
  const auth = useAuth();
  const inputId = useId();
  const [query, setQuery] = useState(selected?.name ?? "");
  const [results, setResults] = useState<InstitutionSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [requestError, setRequestError] = useState("");

  useEffect(() => {
    const normalized = query.trim();

    if (selected && normalized === selected.name) {
      return;
    }

    if (normalized.length < 2) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setIsLoading(true);
      setRequestError("");

      auth
        .searchInstitutions(normalized, type)
        .then(setResults)
        .catch((cause: unknown) => {
          setResults([]);
          setRequestError(
            cause instanceof Error
              ? cause.message
              : "La recherche des établissements a échoué.",
          );
        })
        .finally(() => setIsLoading(false));
    }, 350);

    return () => window.clearTimeout(timeout);
  }, [auth, query, selected, type]);

  function handleQuery(value: string) {
    setQuery(value);
    setRequestError("");

    if (value.trim().length < 2) {
      setResults([]);
    }

    if (selected && value !== selected.name) {
      onSelect(null);
    }
  }

  return (
    <div className="relative sm:col-span-2">
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-slate-800"
      >
        {type === "SCHOOL" ? "École" : "Université ou institut supérieur"}
      </label>

      <p className="mt-1 text-xs leading-5 text-slate-500">
        Recherchez un établissement vérifié dans la base HERITIA.
      </p>

      <div className="relative mt-2">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        />

        <input
          id={inputId}
          value={query}
          onChange={(event) => handleQuery(event.target.value)}
          placeholder={
            type === "SCHOOL"
              ? "Commencez à saisir le nom de l'école"
              : "Commencez à saisir le nom de l'université"
          }
          autoComplete="off"
          role="combobox"
          aria-expanded={results.length > 0}
          aria-invalid={Boolean(error)}
          className="min-h-11 w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-10 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
        />

        {isLoading && (
          <LoaderCircle
            aria-label="Recherche en cours"
            className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-emerald-700"
          />
        )}

        {selected && !isLoading && (
          <Check
            aria-label="Établissement sélectionné"
            className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-700"
          />
        )}
      </div>

      {results.length > 0 && (
        <div className="absolute z-30 mt-2 max-h-64 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
          {results.map((institution) => (
            <button
              key={institution.id}
              type="button"
              onClick={() => {
                onSelect(institution);
                setQuery(institution.name);
                setResults([]);
              }}
              className="flex w-full items-start gap-3 rounded-lg px-3 py-3 text-left transition hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <Building2
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
              />

              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-slate-900">
                  {institution.name}
                </span>
                <span className="mt-0.5 block text-xs text-slate-500">
                  {[institution.city, institution.region, institution.country]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}

      {!isLoading &&
        query.trim().length >= 2 &&
        results.length === 0 &&
        !selected &&
        !requestError && (
          <p className="mt-2 text-xs text-slate-500">
            Aucun établissement vérifié ne correspond à cette recherche.
          </p>
        )}

      {(error || requestError) && (
        <p role="alert" className="mt-2 text-xs font-medium text-red-600">
          {error || requestError}
        </p>
      )}
    </div>
  );
}
