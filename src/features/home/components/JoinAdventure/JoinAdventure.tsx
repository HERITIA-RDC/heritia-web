import { Award, Compass, Landmark, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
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
    description: "Échangez avec des passionnés, chercheurs et passionnés du Congo.",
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
          className="h-full w-full object-cover object-center scale-105 transition-transform duration-1000"
        />
        {/* Deep emerald darkening layer with subtle vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#08231e]/90 via-[#0a2c26]/92 to-[#061e19]/96" />
      </div>

      {/* Ambient warm light halo */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-400/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200 backdrop-blur-md">
          <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
          <span>Devoir de transmission · Souveraineté culturelle</span>
        </div>

        {/* Title */}
        <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Devenez Gardien de la Mémoire
        </h2>

        {/* Manifesto Quote */}
        <blockquote className="mx-auto mt-6 max-w-3xl border-y border-emerald-400/20 py-4 text-base italic leading-relaxed text-emerald-100/90 sm:text-lg">
          « Préserver notre patrimoine n’est pas un acte de nostalgie : c’est l’affirmation de notre souveraineté culturelle. »
          <footer className="mt-2 text-xs font-semibold not-italic tracking-wider text-amber-300">
            — Extrait du Manifeste HERITIA
          </footer>
        </blockquote>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-white/80 sm:text-base sm:leading-7">
          Créez votre compte gratuitement pour explorer les récits millénaires, sauvegarder vos expéditions
          et participer activement à la valorisation du patrimoine de la République Démocratique du Congo.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <button
            type="button"
            onClick={onCreateAccount}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-700 px-8 text-sm font-bold text-white shadow-lg shadow-emerald-950/40 transition-all duration-200 hover:-translate-y-0.5 hover:from-emerald-500 hover:to-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:w-auto"
          >
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span>Créer un compte gratuit</span>
          </button>

          <button
            type="button"
            onClick={onLogin}
            className="inline-flex h-12 w-full items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
          >
            Se connecter
          </button>
        </div>

        {/* 4 Pillars / Benefits */}
        <div className="mt-16 grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, label, description }) => (
            <div
              key={label}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition-all hover:border-white/20 hover:bg-white/10"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                <Icon className="h-5 w-5 stroke-[1.8]" />
              </div>
              <h3 className="mt-3.5 text-sm font-bold text-white leading-snug">
                {label}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-emerald-100/70">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
