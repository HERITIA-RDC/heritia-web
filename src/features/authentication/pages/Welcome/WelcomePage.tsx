import {
  ArrowRight,
  Compass,
  History,
  ShieldCheck,
} from "lucide-react";

import { AuthLayout } from "../../components/AuthLayout";
import { AuthHeader } from "../../components/AuthHeader";

import { useNavigate } from "react-router-dom";

// interface WelcomePageProps {
//   onStart?: () => void;
//   onLogin?: () => void;
// }

// export function WelcomePage({
//   onStart,
//   onLogin,
// }: WelcomePageProps) {
export function WelcomePage () {

   const navigate = useNavigate();

  const onStart = () => {
    navigate("/auth/register");
  };

  const onLogin = () => {
    navigate("/auth/login");
  };

  return (
    <AuthLayout>
      <div className="flex min-h-full flex-col">
        {/* =====================================================
            HEADER
        ====================================================== */}

        <AuthHeader />

        {/* =====================================================
            MAIN
        ====================================================== */}

        <main
          className="
            flex
            flex-1
            items-center
            justify-center
            px-4
            py-10

            sm:px-6
            sm:py-14
          "
        >
          <div
            className="
              w-full
              max-w-lg
              text-center
            "
          >
            {/* =================================================
                EYEBROW
            ================================================= */}

            <div
              className="
                mx-auto
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-emerald-200
                bg-emerald-50
                px-3.5
                py-1.5
                text-xs
                font-semibold
                tracking-wide
                text-emerald-800
              "
            >
              <Compass className="h-3.5 w-3.5" />

              <span>
                VOTRE VOYAGE COMMENCE ICI
              </span>
            </div>

            {/* =================================================
                TITLE
            ================================================= */}

            <h1
              className="
                mt-6
                text-3xl
                font-bold
                leading-[1.08]
                tracking-tight
                text-[var(--heritia-blue)]

                sm:text-4xl
                lg:text-[2.75rem]
              "
            >
              Découvrez la mémoire
              <br />

              <span className="text-emerald-700">
                de la RDC.
              </span>
            </h1>

            {/* =================================================
                DESCRIPTION
            ================================================= */}

            <p
              className="
                mx-auto
                mt-5
                max-w-md
                text-sm
                leading-6
                text-slate-600

                sm:text-base
                sm:leading-7
              "
            >
              Explorez notre histoire, nos peuples,
              nos royaumes et notre patrimoine à travers
              une expérience pensée pour apprendre,
              découvrir et transmettre.
            </p>

            {/* =================================================
                MAIN ACTION
            ================================================= */}

            <div className="mt-8">
              <button
                type="button"
                onClick={onStart}
                className="
                  inline-flex
                  h-11
                  items-center
                  justify-center
                  gap-2.5
                  rounded-xl
                  bg-emerald-700
                  px-7
                  text-sm
                  font-semibold
                  text-white
                  shadow-sm
                  shadow-emerald-900/15
                  transition-all
                  duration-200

                  hover:-translate-y-0.5
                  hover:bg-emerald-800
                  hover:shadow-sm

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-emerald-600
                  focus-visible:ring-offset-2
                "
              >
                Commencer l'aventure

                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* =================================================
                LOGIN
            ================================================= */}

            <p
              className="
                mt-5
                text-sm
                text-slate-500
              "
            >
              Vous avez déjà un compte ?{" "}

              <button
                type="button"
                onClick={onLogin}
                className="
                  font-semibold
                  text-emerald-700
                  transition-colors

                  hover:text-emerald-900
                  hover:underline
                  hover:underline-offset-4

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-emerald-600
                  focus-visible:ring-offset-2
                "
              >
                Se connecter
              </button>
            </p>

            {/* =================================================
                TRUST / VALUES
            ================================================= */}

            <div
              className="
                mx-auto
                mt-10
                grid
                max-w-md
                grid-cols-3
                gap-3
                border-t
                border-slate-200
                pt-7
              "
            >
              <WelcomeValue
                icon={History}
                label="Notre histoire"
              />

              <WelcomeValue
                icon={Compass}
                label="Explorer"
              />

              <WelcomeValue
                icon={ShieldCheck}
                label="Préserver"
              />
            </div>
          </div>
        </main>
      </div>
    </AuthLayout>
  );
}

/* ============================================================
   VALUE
============================================================ */

interface WelcomeValueProps {
  icon: React.ElementType;
  label: string;
}

function WelcomeValue({
  icon: Icon,
  label,
}: WelcomeValueProps) {
  return (
    <div
      className="
        flex
        min-w-0
        flex-col
        items-center
        gap-2
      "
    >
      <span
        className="
          flex
          h-9
          w-9
          items-center
          justify-center
          rounded-full
          bg-emerald-50
          text-emerald-700
        "
      >
        <Icon className="h-4 w-4" />
      </span>

      <span
        className="
          text-center
          text-[11px]
          font-medium
          leading-4
          text-slate-500

          sm:text-xs
        "
      >
        {label}
      </span>
    </div>
  );
}
