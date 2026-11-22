import { ArrowRight, Award, Compass, Layers, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { expeditions, expeditionBadges } from "@/features/expeditions/data/expeditions.data";

export function FeaturedExpeditions() {
  const featuredList = expeditions.slice(0, 3);

  const getBadgeName = (badgeId?: string) => {
    if (!badgeId) return undefined;
    return expeditionBadges.find((b) => b.id === badgeId)?.name;
  };

  return (
    <section
      aria-label="Expéditions guidées mises en avant"
      className="relative overflow-hidden bg-[#fafbfa] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Decorative ambient elements */}
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full bg-emerald-100/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-0 bottom-1/4 h-80 w-80 rounded-full bg-amber-100/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
            <span className="h-px w-8 bg-emerald-700/60" aria-hidden="true" />
            <Compass className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            <span>Parcours d'apprentissage immersifs</span>
            <span className="h-px w-8 bg-emerald-700/60" aria-hidden="true" />
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">
            Les Grandes Expéditions HERITIA
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            Plongez au cœur d'itinéraires guidés par étapes. Observez les pièces de musée, comparez les sources
            et débloquez des distinctions prestigieuses pour votre Passeport de Mémoire.
          </p>
        </div>

        {/* Expeditions Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredList.map((expedition) => {
            const badgeName = getBadgeName(expedition.badgeId);
            return (
              <article
                key={expedition.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-emerald-950/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-700/30 hover:shadow-xl"
              >
                {/* Media banner */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={expedition.image}
                    alt={expedition.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  
                  {/* Theme pill */}
                  <div className="absolute left-4 top-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                      <Sparkles className="h-3 w-3 text-amber-300" aria-hidden="true" />
                      {expedition.theme}
                    </span>
                  </div>

                  {/* Step counter */}
                  <div className="absolute bottom-3 right-4 flex items-center gap-1.5 rounded-md bg-white/90 px-2.5 py-1 text-xs font-bold text-emerald-950 backdrop-blur-sm">
                    <Layers className="h-3.5 w-3.5 text-emerald-700" />
                    <span>{expedition.steps.length} étapes</span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold tracking-tight text-emerald-950 group-hover:text-emerald-800">
                    <Link to={`/expeditions/${expedition.slug}`}>
                      <span className="absolute inset-0 z-0" aria-hidden="true" />
                      {expedition.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-6 text-slate-600 line-clamp-3">
                    {expedition.summary}
                  </p>

                  {/* Reward Badge Preview */}
                  {badgeName && (
                    <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-900">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-200/80 text-amber-800">
                        <Award className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-amber-800/80">
                          Distinction à remporter
                        </span>
                        <span className="font-semibold truncate block">
                          {badgeName}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Action Link */}
                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-emerald-800">
                    <span>Lancer le parcours</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-800 transition-transform group-hover:translate-x-1 group-hover:bg-emerald-700 group-hover:text-white">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Footer Navigation */}
        <div className="mt-12 text-center">
          <Link
            to="/expeditions"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-900/20 bg-white px-7 py-3 text-sm font-semibold text-emerald-950 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-700 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <span>Explorer toutes les expéditions thématiques</span>
            <ArrowRight className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
