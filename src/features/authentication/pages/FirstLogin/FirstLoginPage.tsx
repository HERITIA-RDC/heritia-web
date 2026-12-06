import {
  ArrowRight,
  Compass,
  Globe2,
  Sparkles,
} from "lucide-react";

import { Button } from "@/shared/components/ui/Button/Button";

import { AuthLayout } from "../../components/AuthLayout";
import { AuthHeader } from "../../components/AuthHeader";

interface FirstLoginPageProps {
  userName?: string;

  onContinue?: () => void;
}

export function FirstLoginPage({
  userName,
  onContinue,
}: FirstLoginPageProps) {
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
          <div className="w-full max-w-lg text-center">

            {/* =================================================
                WELCOME ICON
            ================================================= */}

            <div
              className="
                mx-auto
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                bg-emerald-50
                text-emerald-700
              "
            >
              <Sparkles className="h-7 w-7" />
            </div>

            {/* =================================================
                WELCOME
            ================================================= */}

            <p
              className="
                mt-6
                text-sm
                font-semibold
                uppercase
                tracking-[0.18em]
                text-emerald-700
              "
            >
              Bienvenue sur HERITIA
            </p>

            <h1
              className="
                mt-3
                text-3xl
                font-bold
                tracking-tight
                text-[var(--heritia-blue)]

                sm:text-4xl
              "
            >
              {userName
                ? `Bienvenue, ${userName}.`
                : "Bienvenue dans l'aventure."}
            </h1>

            <p
              className="
                mx-auto
                mt-4
                max-w-md
                text-sm
                leading-7
                text-slate-500

                sm:text-base
              "
            >
              Votre compte est maintenant vérifié.
              Il est temps de commencer à explorer
              l'histoire, la culture et le patrimoine
              de la République Démocratique du Congo.
            </p>

            {/* =================================================
                DISCOVERY CARDS
            ================================================= */}

            <div
              className="
                mx-auto
                mt-9
                grid
                max-w-md
                grid-cols-1
                gap-3

                sm:grid-cols-3
              "
            >
              {/* Exploration */}

              <div
                className="
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-slate-100
                  bg-slate-50
                  px-4
                  py-3
                  text-left
                "
              >
                <span
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-emerald-50
                    text-emerald-700
                  "
                >
                  <Compass className="h-4.5 w-4.5" />
                </span>

                <div>
                  <p
                    className="
                      text-xs
                      font-semibold
                      text-slate-900
                    "
                  >
                    Explorer
                  </p>

                  <p
                    className="
                      mt-0.5
                      text-[11px]
                      leading-4
                      text-slate-500
                    "
                  >
                    Découvrez
                  </p>
                </div>
              </div>

              {/* Heritage */}

              <div
                className="
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-slate-100
                  bg-slate-50
                  px-4
                  py-3
                  text-left
                "
              >
                <span
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-amber-50
                    text-amber-700
                  "
                >
                  <Globe2 className="h-4.5 w-4.5" />
                </span>

                <div>
                  <p
                    className="
                      text-xs
                      font-semibold
                      text-slate-900
                    "
                  >
                    Apprendre
                  </p>

                  <p
                    className="
                      mt-0.5
                      text-[11px]
                      leading-4
                      text-slate-500
                    "
                  >
                    Comprenez
                  </p>
                </div>
              </div>

              {/* Journey */}

              <div
                className="
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-slate-100
                  bg-slate-50
                  px-4
                  py-3
                  text-left
                "
              >
                <span
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-emerald-50
                    text-emerald-700
                  "
                >
                  <Sparkles className="h-4.5 w-4.5" />
                </span>

                <div>
                  <p
                    className="
                      text-xs
                      font-semibold
                      text-slate-900
                    "
                  >
                    Progresser
                  </p>

                  <p
                    className="
                      mt-0.5
                      text-[11px]
                      leading-4
                      text-slate-500
                    "
                  >
                    Évoluez
                  </p>
                </div>
              </div>
            </div>

            {/* =================================================
                CONTINUE
            ================================================= */}

            <Button
              type="button"
              onClick={onContinue}
              className="
                mt-9
                w-full
              "
            >
              Commencer mon aventure

              <ArrowRight className="h-4 w-4" />
            </Button>

            {/* =================================================
                FOOTNOTE
            ================================================= */}

            <p
              className="
                mx-auto
                mt-5
                max-w-sm
                text-[11px]
                leading-5
                text-slate-400
              "
            >
              Quelques étapes suffisent pour personnaliser
              votre expérience et commencer votre parcours
              de découverte.
            </p>
          </div>
        </main>
      </div>
    </AuthLayout>
  );
}