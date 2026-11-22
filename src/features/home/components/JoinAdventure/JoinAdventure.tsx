import { Award, Compass, Landmark, ShieldCheck, UsersRound, ArrowRight } from "lucide-react";
import foretImage from "@/assets/images/foret.jpg";
import { useNavigate } from "react-router-dom";

const benefits = [
  {
    icon: Compass,
    label: "Sauvegardez vos découvertes & vos favoris",
    description: "Retrouvez vos articles, objets de musée et repères à tout moment.",
  },
  {
    icon: Award,
    label: "Complétez votre Passeport Culturel",
    description: "Cumulez les distinctions et validez vos étapes d'apprentissage.",
  },
  {
    icon: UsersRound,
    label: "Rejoignez une communauté engagée",
    description: "Échangez avec des passionnés, chercheurs et citoyens du Congo.",
  },
  {
    icon: Landmark,
    label: "Contribuez à la mémoire collective",
    description: "Proposez des sources documentées et participez à la transmission.",
  },
];

export function JoinAdventure() {
  const navigate = useNavigate();

  const onCreateAccount = () => {
    navigate("/auth/register");
  };

  const onLogin = () => {
    navigate("/auth/login");
  };

  return (
    <section
      aria-label="Rejoindre l'aventure HERITIA"
      className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      {/* Forest Background Image */}
      <div className="absolute inset-0">
        <img
          src={foretImage}
          loading="lazy"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center scale-105"
        />
        {/* Solid noble dark overlay */}
        <div className="absolute inset-0 bg-[#081c18]/94" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-950/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
          <ShieldCheck className="h-3.5 w-3.5 text-blue-400" />
          <span>Devoir de transmission · Souveraineté culturelle</span>
        </div>

        {/* Title */}
        <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Devenez Gardien de la Mémoire
        </h2>

        {/* Manifesto Quote */}
        <blockquote className="mx-auto mt-6 max-w-3xl border-y border-white/15 py-4 text-base italic leading-relaxed text-slate-200 sm:text-lg">
          « Préserver notre patrimoine n’est pas un acte de nostalgie : c’est l’affirmation de notre souveraineté culturelle. »
          <footer className="mt-2 text-xs font-semibold not-italic tracking-wider text-blue-300">
            — Extrait du Manifeste HERITIA
          </footer>
        </blockquote>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
          Créez votre compte gratuitement pour explorer les récits millénaires, sauvegarder vos expéditions
          et participer activement à la valorisation du patrimoine de la République Démocratique du Congo.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <button
            type="button"
            onClick={onCreateAccount}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:w-auto"
          >
            <span>Créer un compte gratuit</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onLogin}
            className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-white/20 bg-white/5 px-8 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
          >
            Se connecter
          </button>
        </div>

        {/* 4 Pillars / Benefits */}
        <div className="mt-16 grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, label, description }) => (
            <div
              key={label}
              className="flex flex-col rounded-xl border border-white/10 bg-white/5 p-5 transition-all hover:border-white/20 hover:bg-white/10"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/20 text-blue-300">
                <Icon className="h-5 w-5 stroke-[1.8]" />
              </div>
              <h3 className="mt-3.5 text-sm font-bold text-white leading-snug">
                {label}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
