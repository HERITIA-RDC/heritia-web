import { useState } from "react";
import { Search } from "lucide-react";
import { EmptyState } from "@/shared/components/feedback/EmptyState";
import { helpEntries } from "../data/user-content";
import { PageHeading, Panel } from "../components/UserParts";

export function HelpPage() {
  const [query, setQuery] = useState("");
  const entries = helpEntries.filter(item => `${item.question} ${item.answer}`.toLocaleLowerCase("fr").includes(query.trim().toLocaleLowerCase("fr")));
  return <div className="space-y-6"><PageHeading eyebrow="Comprendre HERITIA" title="Centre d'aide" description="Des réponses pour vous accompagner dans votre parcours de découverte." />
    <Panel><label htmlFor="help-search" className="text-sm font-semibold text-slate-800">Rechercher une réponse</label><div className="relative mt-2"><Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" aria-hidden="true" /><input id="help-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Profil, passeport, badges, expéditions…" className="w-full rounded-xl border border-slate-300 py-3 pl-12 pr-4 text-slate-900 focus:border-emerald-600 focus:outline-none" /></div></Panel>
    <Panel>{entries.length ? <div className="divide-y divide-slate-100">{entries.map(item => <details key={item.question} className="group py-4 first:pt-0 last:pb-0"><summary className="cursor-pointer text-base font-semibold text-slate-900 marker:text-emerald-700">{item.question}</summary><p className="mt-3 pl-5 text-sm leading-7 text-slate-600">{item.answer}</p></details>)}</div> : <EmptyState variant="search" title="Aucune réponse trouvée" description="Essayez un autre mot-clé ou parcourez les questions fréquentes." />}</Panel>
    <Panel><h2 className="text-lg font-semibold text-[var(--heritia-blue)]">Besoin d'une autre réponse ?</h2><p className="mt-2 text-sm leading-7 text-slate-600">L'assistance directe n'est pas encore disponible dans cette version. Revenez consulter cette page à mesure que les parcours HERITIA seront publiés.</p></Panel>
  </div>;
}
