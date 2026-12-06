import { ArrowRight, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { expeditions, expeditionBadges } from "@/features/expeditions/data/expeditions.data";
import { StaggerContainer, StaggerItem } from "@/shared/motion/Stagger";

export function FeaturedExpeditions() {
  const featuredList = expeditions.slice(0, 3);

  const getBadgeName = (badgeId?: string) => {
    if (!badgeId) return undefined;
    return expeditionBadges.find((b) => b.id === badgeId)?.name;
  };

  return (
    <section
      data-scroll-reveal="fade-up"
      aria-label="Expéditions guidées mises en avant"
      className="relative overflow-hidden border-b border-slate-200/80 bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-emerald-800">Parcours guidés</p>

          <h2 className="mt-4 text-3xl font-medium tracking-tight text-[var(--heritia-blue)] sm:text-4xl">
            Les expéditions HERITIA
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            Plongez au cœur d'itinéraires guidés par étapes. Observez les pièces de musée, comparez les sources
            et débloquez des distinctions pour votre Passeport de Mémoire.
          </p>
        </div>

        {/* Expeditions Grid */}
        <StaggerContainer className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredList.map((expedition) => {
            const badgeName = getBadgeName(expedition.badgeId);
            return (
              <StaggerItem key={expedition.id}>
                <article
                  className="heritia-home-card relative z-0 flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white hover:z-10 active:z-10 has-[:focus-visible]:z-10 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--heritia-green)]"
              >
                {/* Media banner */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={expedition.image}
                    alt={expedition.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />

                  {/* Theme pill */}
                  <div className="absolute left-4 top-4">
                    <span className="inline-flex items-center rounded-md bg-[var(--heritia-blue)] px-3 py-1 text-xs font-medium text-white">
                      {expedition.theme}
                    </span>
                  </div>

                  {/* Step counter */}
                  <div className="absolute bottom-3 right-4 rounded-md bg-white px-2.5 py-1 text-xs font-medium text-slate-900">
                    <span>{expedition.steps.length} étapes</span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-medium tracking-tight text-[var(--heritia-blue)]">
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
                    <div className="mt-5 flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-800">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-emerald-50 text-emerald-800">
                        <Award className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-xs text-slate-500">
                          Distinction à remporter
                        </span>
                        <span className="block truncate font-medium">
                          {badgeName}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Action Link */}
                  <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-sm font-medium text-emerald-800">
                    <span>Lancer le parcours</span>
                    <span className="flex h-7 w-7 items-center justify-center text-emerald-800">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Footer Navigation */}
        <div className="mt-12 text-center">
          <Link
            to="/expeditions"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <span>Explorer toutes les expéditions thématiques</span>
            <ArrowRight className="h-4 w-4 text-emerald-800" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
