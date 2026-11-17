import { Landmark, Map, Milestone, UsersRound } from "lucide-react";

import foretImage from "@/assets/images/foret.jpg";
import { useNavigate } from "react-router-dom";

// interface JoinAdventureProps {
//   onCreateAccount?: () => void;
//   onLogin?: () => void;
// }

const benefits = [
  {
    icon: Map,
    label: "Sauvegardez vos découvertes",
  },
  {
    icon: Milestone,
    label: "Suivez votre progression",
  },
  {
    icon: UsersRound,
    label: "Rejoignez une communauté passionnée",
  },
  {
    icon: Landmark,
    label: "Contribuez à la mémoire collective",
  },
];

// export function JoinAdventure({
//   onCreateAccount,
//   onLogin,
// }: JoinAdventureProps) {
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
      className="
    relative
    overflow-hidden
    px-4
    py-14

    sm:px-6
    sm:py-16

    lg:px-8
    lg:py-10
  "
    >
      {/* =====================================================
          FOREST BACKGROUND
      ====================================================== */}

      <div className="absolute inset-0">
        <img
          src={foretImage}
          loading="lazy"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="
            h-full
            w-full
            object-cover
            object-center
          "
        />
      </div>

      {/* =====================================================
          SUBTLE LIGHT
      ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-0
          h-64
          w-96
          -translate-x-1/2
          rounded-full
          bg-emerald-400/10
          blur-3xl
        "
      />

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-4xl
          text-center
        "
      >
        {/* =================================================
            TITLE
        ================================================= */}

        <h2
          className="
            text-3xl
            font-bold
            tracking-tight
            text-white

            sm:text-4xl
          "
        >
          Rejoignez l'aventure HERITIA
        </h2>

        {/* =================================================
            DESCRIPTION
        ================================================= */}

        <p
          className="
            mx-auto
            mt-4
            max-w-4xl
            text-sm
            leading-6
            text-white/80

            sm:text-base
            sm:leading-7
          "
        >
          Créez votre compte gratuitement et commencez à explorer, apprendre et
          préserver le patrimoine historique et culturel de la République
          Démocratique du Congo.
        </p>

        {/* =================================================
            ACTIONS
        ================================================= */}

        <div
          className="
            mt-7
            flex
            flex-col
            items-center
            justify-center
            gap-2.5

            sm:flex-row
          "
        >
          <button
            type="button"
            onClick={onCreateAccount}
            className="
              inline-flex
              h-10
              items-center
              justify-center
              rounded-lg
              bg-emerald-700
              px-6
              text-sm
              font-semibold
              text-white
              shadow-sm
              shadow-black/15
              transition-all
              duration-200

              hover:-translate-y-0.5
              hover:bg-emerald-900
              hover:shadow-sm
            "
          >
            Créer un compte
          </button>

          <button
            type="button"
            onClick={onLogin}
            className="
              inline-flex
              h-10
              items-center
              justify-center
              rounded-lg
              border
              border-white/30
              bg-white/10
              px-6
              text-sm
              font-semibold
              text-white
              backdrop-blur-md
              transition-all
              duration-200

              hover:-translate-y-0.5
              hover:border-white/30
              hover:bg-white/15
            "
          >
            Se connecter
          </button>
        </div>

        {/* =================================================
    BENEFITS
================================================= */}

        <div
          className="
    relative
    left-1/2
    mt-10
    grid
    w-[90vw]
    -translate-x-1/2
    grid-cols-1
    gap-y-5

    sm:grid-cols-2
    sm:gap-x-10
    sm:gap-y-5

    lg:grid-cols-4
    lg:gap-10

    xl:gap-14
  "
        >
          {benefits.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="
          flex
          min-w-0
          items-center
          justify-start
          gap-3
        "
            >
              {/* Icon */}

              <span
                className="
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            text-emerald-300
          "
              >
                <Icon
                  className="
              h-5
              w-5
              stroke-[1.7]
            "
                />
              </span>

              {/* Label */}

              <span
                className="
            min-w-0
            w-full
            text-left
            text-xs
            font-medium
            leading-5
            text-white/85

            sm:text-sm

            lg:max-w-72
            xl:max-w-none
          "
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
