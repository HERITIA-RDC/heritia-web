import {
  Bell,
  Building2,
  CalendarDays,
  ExternalLink,
  FileText,
  RefreshCw,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "@/shared/auth";
import { playerApi } from "@/shared/auth/player-api";
import type { PlayerInstitutionSpace } from "@/shared/player/player-institution.types";
import { PageHeading, Panel } from "../components/UserParts";

type LoadStatus = "idle" | "loading" | "ready" | "error";

export function InstitutionPage() {
  const { playerOverview } = useAuth();
  const [space, setSpace] = useState<PlayerInstitutionSpace | null>(null);
  const [status, setStatus] = useState<LoadStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setStatus("loading");
    setError(null);

    try {
      const result = await playerApi.getInstitutionSpace();
      setSpace(result);
      setStatus("ready");
    } catch (cause) {
      setSpace(null);
      setStatus("error");
      setError(
        cause instanceof Error
          ? cause.message
          : "L'espace institutionnel n'est pas disponible.",
      );
    }
  }, []);

  useEffect(() => {
    if (
      !playerOverview
      || playerOverview.affiliation.status === "NONE"
      || playerOverview.affiliation.status === "REVOKED"
    ) {
      return;
    }

    const initialLoad = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(initialLoad);
  }, [load, playerOverview]);

  if (
    playerOverview
    && (
      playerOverview.affiliation.status === "NONE"
      || playerOverview.affiliation.status === "REVOKED"
    )
  ) {
    return (
      <div className="space-y-6">
        <PageHeading
          eyebrow="Votre réseau"
          title="Mon établissement"
          description="Les informations et activités de votre institution apparaîtront après un rattachement actif."
        />
        <Panel>
          <div className="py-8 text-center">
            <Building2
              className="mx-auto h-7 w-7 text-slate-400"
              aria-hidden="true"
            />
            <h2 className="mt-3 font-semibold text-slate-900">
              Aucun établissement actif
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
              Vous pouvez rechercher et rejoindre une institution depuis les
              paramètres de votre compte.
            </p>
            <Link
              to="/profile/settings"
              className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-emerald-900 px-5 text-sm font-bold text-white hover:bg-emerald-800"
            >
              Ouvrir les paramètres
            </Link>
          </div>
        </Panel>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Votre réseau"
        title="Mon établissement"
        description="Retrouvez les informations, annonces et activités que votre institution met à la disposition de ses joueurs."
      />

      {status === "loading" && !space && (
        <Panel>
          <p className="flex items-center justify-center gap-2 py-10 text-sm text-slate-500">
            <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
            Chargement de l'espace institutionnel
          </p>
        </Panel>
      )}

      {status === "error" && (
        <Panel>
          <div className="py-8 text-center">
            <p className="font-semibold text-red-900">
              Espace institutionnel indisponible
            </p>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-red-700">
              {error}
            </p>
            <button
              type="button"
              onClick={() => void load()}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border border-red-200 px-4 text-sm font-semibold text-red-800 hover:bg-red-50"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Réessayer
            </button>
          </div>
        </Panel>
      )}

      {space && (
        <>
          <section className="overflow-hidden rounded-2xl border border-emerald-200 bg-white">
            <div className="bg-gradient-to-r from-emerald-950 to-emerald-800 p-6 text-white sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white/15">
                  {space.institution.logoUrl ? (
                    <img
                      src={space.institution.logoUrl}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Building2 className="h-7 w-7" aria-hidden="true" />
                  )}
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.16em] text-emerald-100">
                    Affiliation {space.affiliationStatus === "VERIFIED" ? "vérifiée" : "enregistrée"}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                    {space.institution.name}
                  </h2>
                  <p className="mt-2 text-sm text-emerald-50/85">
                    {[space.institution.city, space.institution.country]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
              </div>
              {space.institution.description && (
                <p className="mt-5 max-w-3xl text-sm leading-7 text-emerald-50/85">
                  {space.institution.description}
                </p>
              )}
            </div>
          </section>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
            <Panel>
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-emerald-800" aria-hidden="true" />
                <h2 className="font-semibold text-[var(--heritia-blue)]">Annonces</h2>
              </div>
              {space.announcements.length ? (
                <div className="mt-5 space-y-4">
                  {space.announcements.map((announcement) => (
                    <article
                      key={announcement.id}
                      className="rounded-xl border border-slate-200 p-4"
                    >
                      <h3 className="text-sm font-semibold text-slate-900">
                        {announcement.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {announcement.body}
                      </p>
                      <p className="mt-3 text-[11px] text-slate-400">
                        {new Date(announcement.publishedAt).toLocaleString("fr-CD")}
                      </p>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-5 text-sm leading-6 text-slate-600">
                  Aucune annonce publiée par votre établissement.
                </p>
              )}
            </Panel>

            <Panel>
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-emerald-800" aria-hidden="true" />
                <h2 className="font-semibold text-[var(--heritia-blue)]">
                  Contenus et activités
                </h2>
              </div>
              {space.resources.length ? (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {space.resources.map((resource) => (
                    <article
                      key={resource.id}
                      className="flex flex-col rounded-xl border border-slate-200 p-4"
                    >
                      <span className="w-fit rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-800">
                        {resourceTypeLabel(resource.type)}
                      </span>
                      <h3 className="mt-3 text-sm font-semibold text-[var(--heritia-blue)]">
                        {resource.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                        {resource.summary}
                      </p>
                      {resource.startsAt && (
                        <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                          {new Date(resource.startsAt).toLocaleString("fr-CD")}
                        </p>
                      )}
                      {resource.path && (
                        <Link
                          to={resource.path}
                          className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-emerald-800 hover:underline"
                        >
                          Ouvrir
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-5 text-sm leading-6 text-slate-600">
                  Aucun contenu institutionnel n'est disponible pour le moment.
                </p>
              )}
            </Panel>
          </div>
        </>
      )}
    </div>
  );
}

function resourceTypeLabel(
  type: "PUBLICATION" | "QUIZ" | "EXPEDITION" | "EVENT" | "ACTIVITY",
) {
  const labels = {
    PUBLICATION: "Publication",
    QUIZ: "Quiz",
    EXPEDITION: "Expédition",
    EVENT: "Événement",
    ACTIVITY: "Activité",
  } as const;

  return labels[type];
}
