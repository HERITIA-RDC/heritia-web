import { ArrowRight, Compass, MapPinned } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/shared/components/ui/Button";

interface UnavailableAction {
  label: string;
  to: string;
}

interface UnavailablePageProps {
  type: "not-found" | "under-development";
  title?: string;
  description?: string;
  context?: string;
  primaryAction?: UnavailableAction;
  secondaryAction?: UnavailableAction;
}

const contentByType = {
  "not-found": {
    eyebrow: "Chemin introuvable · 404",
    title: "Cette route ne figure pas sur notre carte.",
    description:
      "La page que vous recherchez est introuvable. Revenez à l’accueil ou poursuivez votre exploration dans HERITIA.",
    visualLabel: "Aucune trace sur ce chemin",
    primaryAction: { label: "Retour à l’accueil", to: "/" },
    secondaryAction: { label: "Explorer HERITIA", to: "/explorer" },
  },
  "under-development": {
    eyebrow: "En développement",
    title: "Cette partie de l’aventure arrive bientôt.",
    description:
      "Nous préparons encore cet espace de HERITIA. Revenez un peu plus tard pour poursuivre votre exploration.",
    visualLabel: "Fragment à révéler",
    primaryAction: { label: "Retourner à Explorer", to: "/explorer" },
    secondaryAction: { label: "Retour à l’accueil", to: "/" },
  },
} as const;

export function UnavailablePage({
  type,
  title,
  description,
  context,
  primaryAction,
  secondaryAction,
}: UnavailablePageProps) {
  const content = contentByType[type];
  const primary = primaryAction ?? content.primaryAction;
  const secondary = secondaryAction ?? content.secondaryAction;
  const VisualIcon = type === "not-found" ? Compass : MapPinned;

  return (
    <section className="relative isolate overflow-hidden bg-white text-slate-900">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-emerald-50/55 to-transparent" />
      <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] w-full max-w-7xl items-center gap-12 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16 lg:px-12 lg:py-20">
        <div className="order-2 max-w-2xl lg:order-1">
          <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" />
            {content.eyebrow}
          </p>
          {context && (
            <p className="mt-5 text-sm font-semibold text-slate-500">
              HERITIA / {context}
            </p>
          )}
          <h1 className="mt-5 max-w-2xl text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.08] tracking-tight text-[var(--heritia-blue)]">
            {title ?? content.title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            {description ?? content.description}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" rounded="pill" className="min-h-12 px-6">
              <Link to={primary.to}>
                {primary.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            {secondary && (
              <Button
                asChild
                variant="outline"
                size="lg"
                rounded="pill"
                className="min-h-12 px-6 text-emerald-900"
              >
                <Link to={secondary.to}>{secondary.label}</Link>
              </Button>
            )}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative order-1 min-h-64 overflow-hidden rounded-[2rem] border border-emerald-900/10 bg-[var(--heritia-surface)] sm:min-h-88 lg:order-2 lg:min-h-112"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,78,59,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,78,59,0.045)_1px,transparent_1px)] bg-size-[52px_52px]" />
          <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full border border-emerald-800/10" />
          <div className="absolute -right-9 -top-12 h-56 w-56 rounded-full border border-emerald-800/10" />
          <svg
            viewBox="0 0 500 440"
            fill="none"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M-30 350C75 350 83 282 166 282C249 282 243 139 345 139C418 139 438 75 530 75"
              stroke="#9BB9A7"
              strokeWidth="2"
              strokeDasharray="6 10"
            />
            <circle
              cx="166"
              cy="282"
              r="6"
              fill="#D8E8DC"
              stroke="#2F7253"
              strokeWidth="2"
            />
            <circle
              cx="345"
              cy="139"
              r="6"
              fill="#D8E8DC"
              stroke="#2F7253"
              strokeWidth="2"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center px-8">
            <div className="w-full max-w-64 -rotate-3 rounded-[1.75rem] border border-emerald-900/10 bg-white/95 p-7 shadow-[0_24px_70px_rgba(15,50,39,0.09)] sm:max-w-72 sm:p-9">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-800">
                <VisualIcon className="h-7 w-7" strokeWidth={1.5} />
              </div>
              <div className="mt-9 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" />
                <span className="h-px flex-1 bg-emerald-900/20" />
              </div>
              <p className="mt-4 text-sm font-bold leading-6 tracking-tight text-[var(--heritia-blue)]">
                {content.visualLabel}
              </p>
              <p className="mt-1 text-xs text-slate-500">HERITIA RDC</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
