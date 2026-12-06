import { chronologyFallbackMedia, referenceMedia } from "../data/chronology-media";
import { SafeImage } from "@/shared/components/media/SafeImage";
import type { ChronologyReference } from "../types/chronology.types";

export function ChronologyReferenceVisual({
  reference,
}: {
  reference: ChronologyReference;
}) {
  const media = referenceMedia[reference.id] ?? chronologyFallbackMedia;
  const territories = reference.id === "territories-through-time";
  return (
    <figure className="relative grid min-h-72 overflow-hidden rounded-3xl border border-slate-200 bg-[var(--heritia-memory-wash)] sm:min-h-96 lg:min-h-112 lg:grid-cols-[1.1fr_0.9fr]">
      <div
        className={`relative min-h-52 overflow-hidden ${territories ? "lg:order-2" : ""}`}
      >
        <SafeImage
          src={media.src}
          alt={media.alt}
          style={{ objectPosition: media.position }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8">
        <span className="text-xs font-bold uppercase tracking-[0.17em] text-[var(--chronicle-accent)]">
          Repère historique
        </span>
        <div>
          <div aria-hidden="true" className="mb-5 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--chronicle-accent)]" />
            <span className="h-px flex-1 bg-[var(--chronicle-line)]" />
            <span className="h-2 w-2 rounded-full border border-[var(--chronicle-accent)]" />
          </div>
          <p className="text-2xl font-bold leading-tight tracking-tight text-[var(--heritia-blue)] sm:text-3xl">
            {reference.title}
          </p>
          <figcaption className="mt-4 text-xs leading-5 text-slate-600">
            Image d’évocation. Les dates, lieux et provenances attendent des
            sources documentaires.
          </figcaption>
        </div>
      </div>
    </figure>
  );
}
