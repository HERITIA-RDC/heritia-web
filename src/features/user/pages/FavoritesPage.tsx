import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { playerApi, type PlayerFavorite, type PlayerFavoriteKind } from "@/shared/auth/player-api";
import {
  getPublishedContributions,
  getPublishedExpeditions,
  getPublishedResources,
  type PublicContentDomain,
} from "@/services/public-content.api";
import { PageHeading, Panel } from "../components/UserParts";

type CatalogItem = { kind: PlayerFavoriteKind; id: string; title: string };
const domains: PublicContentDomain[] = ["articles", "museum", "parks", "explorer", "chronology"];
const labels: Record<PlayerFavoriteKind, string> = {
  contribution: "Article", expedition: "Expédition", articles: "Article",
  museum: "Musée", parks: "Parc", explorer: "Explorer", chronology: "Chronologie",
};
const destinations: Record<PlayerFavoriteKind, string> = {
  contribution: "/articles", expedition: "/expeditions", articles: "/articles",
  museum: "/musee", parks: "/explorer", explorer: "/explorer", chronology: "/chronologie",
};

async function loadCatalog(): Promise<CatalogItem[]> {
  const [contributions, expeditions, ...resources] = await Promise.all([
    getPublishedContributions({ pageSize: 100 }),
    getPublishedExpeditions(),
    ...domains.map((domain) => getPublishedResources(domain)),
  ]);
  return [
    ...contributions.map((item) => ({ kind: "contribution" as const, id: item.id, title: item.title })),
    ...expeditions.map((item) => ({ kind: "expedition" as const, id: item.id, title: item.title })),
    ...resources.flatMap((items, index) => items.map((item) => ({ kind: domains[index]!, id: item.id, title: item.title }))),
  ];
}

export function FavoritesPage() {
  const [favorites, setFavorites] = useState<PlayerFavorite[]>([]);
  const [catalog, setCatalog] = useState<CatalogItem[]>([]);
  const [selected, setSelected] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    Promise.allSettled([playerApi.listFavorites(), loadCatalog()]).then(([saved, available]) => {
      if (!active) return;
      if (saved.status === "fulfilled") setFavorites(saved.value.items);
      else setError(saved.reason instanceof Error ? saved.reason.message : "Favoris indisponibles.");
      if (available.status === "fulfilled") setCatalog(available.value);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);

  const choices = catalog.filter((item) => !favorites.some((favorite) => favorite.resourceKind === item.kind && favorite.resourceId === item.id));

  async function add() {
    const item = choices.find((choice) => `${choice.kind}:${choice.id}` === selected);
    if (!item) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const favorite = await playerApi.addFavorite(item.kind, item.id);
      setFavorites((current) => [favorite, ...current.filter((entry) => entry.id !== favorite.id)]);
      setSelected("");
      setNotice("Favori enregistré dans votre compte.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Enregistrement impossible.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await playerApi.removeFavorite(id);
      setFavorites((current) => current.filter((item) => item.id !== id));
      setNotice("Favori supprimé de votre compte.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Suppression impossible.");
    } finally {
      setBusy(false);
    }
  }

  return <div className="space-y-6">
    <PageHeading eyebrow="Votre sélection" title="Favoris" description="Retrouvez et gérez les contenus culturels enregistrés dans votre compte." />
    <Panel>
      <h2 className="text-lg font-semibold">Ajouter un contenu publié</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        <select aria-label="Contenu à enregistrer" value={selected} onChange={(event) => setSelected(event.target.value)} disabled={loading || busy} className="min-h-11 min-w-0 flex-1 rounded-xl border border-[var(--heritia-blue-line)] bg-white px-3 text-sm">
          <option value="">Choisir un contenu</option>
          {choices.map((item) => <option key={`${item.kind}:${item.id}`} value={`${item.kind}:${item.id}`}>{labels[item.kind]} · {item.title}</option>)}
        </select>
        <button type="button" onClick={() => void add()} disabled={!selected || busy} className="min-h-11 rounded-xl bg-[var(--heritia-green)] px-4 text-sm font-semibold text-white disabled:opacity-50">Enregistrer</button>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
      {notice && <p role="status" className="mt-3 text-sm text-[var(--heritia-green-ink)]">{notice}</p>}
    </Panel>
    <Panel>
      <h2 className="text-lg font-semibold">Mes favoris</h2>
      {loading && <p role="status" className="mt-5 text-sm">Chargement des favoris…</p>}
      {!loading && !error && favorites.length === 0 && <div className="py-10 text-center"><Heart className="mx-auto size-8 text-[var(--heritia-green)]" /><p className="mt-4 font-semibold">Aucun favori enregistré</p><Link to="/explorer" className="mt-3 inline-flex text-sm font-semibold text-[var(--heritia-green)]">Explorer les contenus</Link></div>}
      <ul className="mt-4 divide-y divide-[var(--heritia-blue-line)]">{favorites.map((favorite) => <li key={favorite.id} className="flex flex-wrap items-center justify-between gap-4 py-4"><div><p className="text-xs text-[var(--heritia-blue-soft)]">{labels[favorite.resourceKind]}</p><p className="font-semibold">{favorite.resource?.title ?? "Contenu indisponible"}</p><p className="text-xs text-[var(--heritia-blue-soft)]">Ajouté le {new Date(favorite.createdAt).toLocaleDateString("fr-CD")}</p></div><div className="flex items-center gap-3">{favorite.available && <Link to={destinations[favorite.resourceKind]} className="text-sm font-semibold text-[var(--heritia-green)]">Voir</Link>}<button type="button" disabled={busy} onClick={() => void remove(favorite.id)} className="rounded-xl border border-[var(--heritia-blue-line)] px-3 py-2 text-sm disabled:opacity-50">Retirer</button></div></li>)}</ul>
    </Panel>
  </div>;
}
