import { Award, Compass, Landmark, UsersRound, ArrowRight } from "lucide-react";
import foretImage from "@/assets/images/foret.jpg";
import { useNavigate } from "react-router-dom";

const benefits = [
  {
    icon: Compass,
    label: "Sauvegardez vos découvertes & favoris",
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
      data-scroll-reveal="fade-in"
      aria-label="Rejoindre l'aventure HERITIA"
      className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      {/* Background Image with soft neutral charcoal overlay */}
      <div className="absolute inset-0">
        <img
          src={foretImage}
          loading="lazy"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-[var(--heritia-blue-raised)]/85" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="text-sm font-medium text-emerald-100">Transmettre la mémoire</p>

        {/* Title */}
        <h2 className="mt-5 text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl">
          Devenez Gardien de la Mémoire
        </h2>

        {/* Description */}
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
          Créez votre compte gratuitement pour explorer les récits millénaires, sauvegarder vos expéditions
          et participer activement à la valorisation du patrimoine de la République Démocratique du Congo.
        </p>

        {/* Actions - Crisp softened contrast */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onCreateAccount}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-medium text-[var(--heritia-blue)] transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
          >
            <span>Créer un compte gratuit</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onLogin}
            className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-white/30 bg-transparent px-6 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
          >
            Se connecter
          </button>
        </div>

        {/* 4 Pillars / Benefits */}
        <div className="mt-14 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, label, description }) => (
            <div
              key={label}
              className="flex flex-col rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:bg-white/[0.06]"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-slate-200">
                <Icon className="h-4 w-4 stroke-[1.8]" />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-white leading-snug">
                {label}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
