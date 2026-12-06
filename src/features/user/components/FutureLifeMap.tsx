import { Box } from "lucide-react";

/** Conteneur autonome, destiné à être remplacé par la future carte 3D. */
export function FutureLifeMap() {
  return <section aria-label="Future Carte de vie" className="relative isolate flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-[var(--heritia-green)]/25 bg-[var(--heritia-green-soft)]/40 px-6 py-12 text-center sm:min-h-[500px]">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(117,76,150,.09),transparent_55%)]" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-6 rounded-[20px] border border-dashed border-[var(--heritia-green)]/20" />
    <div className="relative grid size-24 place-items-center rounded-full border border-dashed border-[var(--heritia-green)]/50 bg-white/75">
      <span className="absolute inset-3 rounded-full border border-[var(--heritia-green)]/25" aria-hidden="true" />
      <span className="grid size-14 place-items-center rounded-full border border-[var(--heritia-green)]/45 bg-[var(--heritia-green)]/10 text-[var(--heritia-green)]"><Box className="size-6" strokeWidth={1.7} aria-hidden="true" /></span>
    </div>
    <p className="relative mt-7 rounded-full border border-violet-400/25 bg-violet-100/45 px-3 py-1 text-xs font-semibold text-[var(--heritia-green-ink)]">Fragment à développer</p>
    <h2 className="relative mt-4 text-xl font-semibold text-[var(--heritia-blue)]">La Carte de vie prend forme</h2>
    <p className="relative mt-3 max-w-lg text-sm leading-6 text-[var(--heritia-blue-soft)]">Une future carte interactive en 3D révélera progressivement certaines zones au fil de vos découvertes. Aucun territoire ni niveau de révélation n’est encore affiché.</p>
  </section>;
}
