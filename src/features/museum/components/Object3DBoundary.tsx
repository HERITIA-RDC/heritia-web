import { Box, LoaderCircle, TriangleAlert } from "lucide-react";
import type { MuseumObject3DAsset } from "../types/museum.types";

export function Object3DBoundary({ asset }: { asset?: MuseumObject3DAsset }) {
  const status = asset?.status ?? "unavailable";
  const Icon =
    status === "ready"
      ? LoaderCircle
      : status === "unsupported"
        ? TriangleAlert
        : Box;
  const title =
    status === "ready"
      ? "Chargement du modèle 3D"
      : status === "unsupported"
        ? "Format 3D non pris en charge"
        : "Observation 3D en préparation";
  const description =
    status === "ready"
      ? "Le viewer chargera le modèle indépendamment du reste de la page."
      : status === "unsupported"
        ? "Le fichier reste référencé, mais ce navigateur ne peut pas encore l’afficher."
        : "Aucun modèle 3D documenté, crédité et licencié n’est disponible pour le moment.";

  return (
    <div className="relative flex min-h-80 items-center justify-center overflow-hidden rounded-2xl border border-[var(--heritia-museum-line)] bg-gradient-to-br from-[#253843] via-[var(--heritia-museum-accent)] to-[#263d44] p-6 text-center text-white sm:min-h-96">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,.45) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute h-56 w-56 rounded-full border border-white/10 sm:h-72 sm:w-72"
      />
      <div
        aria-hidden="true"
        className="absolute h-36 w-36 rounded-full border border-dashed border-white/15 sm:h-48 sm:w-48"
      />
      <div className="relative z-10 max-w-md">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
          <Icon
            className={`h-7 w-7 ${status === "ready" ? "animate-spin motion-reduce:animate-none" : ""}`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </span>
        <p className="mt-6 text-xs font-bold uppercase tracking-[.2em] text-slate-200">
          Viewer local à l’objet
        </p>
        <h2 className="mt-3 text-2xl font-semibold">{title}</h2>
        <p className="mt-3 text-sm leading-7 text-slate-200">{description}</p>
      </div>
    </div>
  );
}
