import { Link } from "react-router-dom";
import { ArrowRight, Award, Compass, Route } from "lucide-react";
import { useJourney } from "../contexts/JourneyContext";
import { PageHeading, Panel } from "../components/UserParts";
import { FutureLifeMap } from "../components/FutureLifeMap";

export function LifeMapPage() {
  const journey = useJourney();
  const completed = journey.expeditions.filter(
    (expedition) => journey.expeditionStatus(expedition) === "completed",
  );
  const active = journey.expeditions.filter(
    (expedition) => journey.expeditionStatus(expedition) === "active",
  );
  const events = [...journey.state.events].sort(
    (first, second) => new Date(second.at).getTime() - new Date(first.at).getTime(),
  );

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Votre parcours personnel"
        title="Carte de vie"
        description="Retrouvez les étapes de votre parcours culturel et les expéditions que vous avez commencées ou terminées."
      />
      <FutureLifeMap />
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Étapes traversées", value: journey.completedCount, icon: Route },
          { label: "Expéditions terminées", value: completed.length, icon: Compass },
          { label: "Distinctions obtenues", value: journey.badgeCount, icon: Award },
        ].map(({ label, value, icon: Icon }) => (
          <Panel key={label}>
            <div className="flex items-center justify-between gap-3 text-sm text-[var(--heritia-blue-soft)]">
              <span>{label}</span><Icon className="size-5 text-[var(--heritia-green)]" aria-hidden="true" />
            </div>
            <strong className="mt-4 block text-3xl font-semibold tabular-nums">{value}</strong>
          </Panel>
        ))}
      </div>
      <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,.8fr)]">
        <Panel>
          <h2 className="text-lg font-semibold">Vos étapes</h2>
          {events.length ? (
            <ol className="mt-5 space-y-0 border-l-2 border-[var(--heritia-blue-line)]">
              {events.map((event) => {
                const expedition = journey.expeditions.find((item) => item.id === event.expeditionId);
                const step = expedition?.steps.find((item) => item.id === event.stepId);
                return (
                  <li key={event.id} className="relative pb-6 pl-6 last:pb-0">
                    <span className="absolute -left-[7px] top-1 size-3 rounded-full bg-[var(--heritia-green)]" aria-hidden="true" />
                    <p className="font-medium">{event.type === "start" ? `Expédition commencée : ${expedition?.title ?? "Parcours culturel"}` : step?.title ?? "Étape terminée"}</p>
                    <p className="mt-1 text-sm text-[var(--heritia-blue-soft)]">{new Date(event.at).toLocaleDateString("fr-CD")}</p>
                  </li>
                );
              })}
            </ol>
          ) : <p className="mt-4 text-sm leading-6 text-[var(--heritia-blue-soft)]">Votre carte prendra forme dès votre première expédition.</p>}
          <Link to="/profile/expeditions" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--heritia-green)]">Explorer les expéditions <ArrowRight className="size-4" /></Link>
        </Panel>
        <div className="space-y-5">
          <Panel>
            <h2 className="text-lg font-semibold">En cours</h2>
            {active.length ? <ul className="mt-4 space-y-4">{active.map((expedition) => <li key={expedition.id}><p className="font-medium">{expedition.title}</p><p className="mt-1 text-sm text-[var(--heritia-blue-soft)]">{journey.expeditionProgress(expedition)} % des étapes terminées</p><div className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--heritia-blue-track)]"><div className="h-full rounded-full bg-[var(--heritia-green)]" style={{ width: `${journey.expeditionProgress(expedition)}%` }} /></div></li>)}</ul> : <p className="mt-4 text-sm text-[var(--heritia-blue-soft)]">Aucune expédition en cours.</p>}
          </Panel>
          <Panel>
            <h2 className="text-lg font-semibold">Expéditions terminées</h2>
            {completed.length ? <ul className="mt-4 space-y-2 text-sm">{completed.map((expedition) => <li key={expedition.id}>{expedition.title}</li>)}</ul> : <p className="mt-4 text-sm text-[var(--heritia-blue-soft)]">Aucune expédition terminée pour le moment.</p>}
            <Link to="/profile/passport" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--heritia-green)]">Voir mon passeport <ArrowRight className="size-4" /></Link>
          </Panel>
        </div>
      </div>
    </div>
  );
}
