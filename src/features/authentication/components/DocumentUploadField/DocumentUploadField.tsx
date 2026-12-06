import {
  CheckCircle2,
  FileText,
  RefreshCw,
  Trash2,
  Upload,
} from "lucide-react";
import { useId, useState } from "react";

const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];
const maximumSize = 5 * 1024 * 1024;

interface DocumentUploadFieldProps {
  label: string;
  description: string;
  required?: boolean;
  value: File | null;
  onChange: (file: File | null) => void;
  error?: string;
}

export function DocumentUploadField({
  label,
  description,
  required = false,
  value,
  onChange,
  error,
}: DocumentUploadFieldProps) {
  const inputId = useId();
  const [localError, setLocalError] = useState("");

  function selectFile(file?: File) {
    setLocalError("");

    if (!file) {
      return;
    }

    if (!allowedTypes.includes(file.type)) {
      setLocalError("Utilisez un fichier PDF, JPEG ou PNG.");
      return;
    }

    if (file.size > maximumSize) {
      setLocalError("Le fichier ne doit pas dépasser 5 Mo.");
      return;
    }

    onChange(file);
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold text-slate-900">{label}</h3>
            <span
              className={
                required
                  ? "rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-800"
                  : "rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-600"
              }
            >
              {required ? "Requis" : "Optionnel"}
            </span>
          </div>

          <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
        </div>

        <FileText
          aria-hidden="true"
          className="h-5 w-5 shrink-0 text-emerald-700"
        />
      </div>

      {value ? (
        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 sm:flex-row sm:items-center">
          <CheckCircle2
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-emerald-700"
          />

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[var(--heritia-blue)]">
              {value.name}
            </p>
            <p className="mt-0.5 text-xs text-emerald-800">
              {(value.size / 1024 / 1024).toFixed(2)} Mo · Prêt à envoyer
            </p>
          </div>

          <div className="flex gap-2">
            <label
              htmlFor={inputId}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
            >
              <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
              Remplacer
            </label>

            <button
              type="button"
              onClick={() => onChange(null)}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
            >
              <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
              Retirer
            </button>
          </div>
        </div>
      ) : (
        <label
          htmlFor={inputId}
          className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center transition hover:border-emerald-500 hover:bg-emerald-50/40"
        >
          <Upload aria-hidden="true" className="h-5 w-5 text-emerald-700" />
          <span className="mt-2 text-sm font-semibold text-slate-800">
            Choisir un document
          </span>
          <span className="mt-1 text-xs text-slate-500">
            PDF, JPEG ou PNG · 5 Mo maximum
          </span>
        </label>
      )}

      <input
        id={inputId}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
        className="sr-only"
        onChange={(event) => {
          selectFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />

      {(error || localError) && (
        <p role="alert" className="mt-2 text-xs font-medium text-red-600">
          {error || localError}
        </p>
      )}
    </article>
  );
}
