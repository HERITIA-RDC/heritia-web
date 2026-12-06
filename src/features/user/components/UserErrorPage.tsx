import { Link, useRouteError } from "react-router-dom";

export function UserErrorPage() {
  const error = useRouteError();
  console.error("Erreur dans l'espace personnel HERITIA", error);
  return <main className="mx-auto flex min-h-screen max-w-xl flex-col items-start justify-center px-6"><p className="text-xs font-bold uppercase tracking-widest text-emerald-700">Espace personnel</p><h1 className="mt-3 text-3xl font-bold text-[var(--heritia-blue)]">Cette page n'a pas pu s'ouvrir</h1><p className="mt-4 text-slate-600">Une erreur est survenue pendant le chargement. Vous pouvez actualiser la page ou revenir à l'accueil.</p><div className="mt-6 flex flex-wrap gap-3"><button onClick={() => window.location.reload()} className="rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white">Réessayer</button><Link to="/" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800">Accueil</Link></div></main>;
}
