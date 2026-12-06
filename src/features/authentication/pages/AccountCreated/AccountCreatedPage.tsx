import {
  ArrowRight,
  Check,
  Compass,
  Sparkles,
} from "lucide-react";

import { Button } from "@/shared/components/ui/Button/Button";

import { AuthLayout } from "../../components/AuthLayout";
import { AuthHeader } from "../../components/AuthHeader";

interface AccountCreatedPageProps {
  userName?: string;
  onStartExploring?: () => void;
}

export function AccountCreatedPage({
  userName,
  onStartExploring,
}: AccountCreatedPageProps) {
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
                SUCCESS ICON
            ================================================= */}

            <div
              className="
                relative
                mx-auto
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                bg-emerald-50
                text-emerald-700
              "
            >
              <Check
                className="
                  h-9
                  w-9
                  stroke-[2.5]
                "
              />

              <span
                className="
                  absolute
                  -right-1
                  -top-1
                  flex
                  h-7
                  w-7
                  items-center
                  justify-center
                  rounded-full
                  bg-white
                  text-amber-500
                  shadow-sm
                "
              >
                <Sparkles className="h-4 w-4" />
              </span>
            </div>

            {/* =================================================
                SUCCESS LABEL
            ================================================= */}

            <p
              className="
                mt-7
                text-xs
                font-semibold
                uppercase
                tracking-[0.18em]
                text-emerald-700
              "
            >
              Votre compte est prêt
            </p>

            {/* =================================================
                TITLE
            ================================================= */}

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
              Félicitations
              {userName
                ? `, ${userName}`
                : ""}
              !
            </h1>

            {/* =================================================
                DESCRIPTION
            ================================================= */}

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
              Votre compte HERITIA a été créé avec
              succès. Votre parcours de découverte
              commence maintenant.
            </p>

            {/* =================================================
                JOURNEY CARD
            ================================================= */}

            <div
              className="
                mx-auto
                mt-8
                flex
                max-w-md
                items-center
                gap-4
                rounded-2xl
                border
                border-slate-100
                bg-slate-50
                p-4
                text-left
              "
            >
              {/* Icon */}

              <div
                className="
                  flex
                  h-11
                  w-11
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-emerald-50
                  text-emerald-700
                "
              >
                <Compass className="h-5 w-5" />
              </div>

              {/* Text */}

              <div className="min-w-0">
                <p
                  className="
                    text-sm
                    font-semibold
                    text-slate-900
                  "
                >
                  Votre aventure vous attend
                </p>

                <p
                  className="
                    mt-1
                    text-xs
                    leading-5
                    text-slate-500
                  "
                >
                  Explorez des lieux, des personnages,
                  des traditions et des récits qui
                  racontent notre histoire.
                </p>
              </div>
            </div>

            {/* =================================================
                CTA
            ================================================= */}

            <Button
              type="button"
              onClick={onStartExploring}
              className="
                mt-8
                w-full
              "
            >
              Commencer à explorer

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
              Chaque découverte vous rapproche
              davantage de notre mémoire collective.
            </p>
          </div>
        </main>
      </div>
    </AuthLayout>
  );
}