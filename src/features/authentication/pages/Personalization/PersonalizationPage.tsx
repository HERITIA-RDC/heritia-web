import {
  ArrowRight,
  Compass,
  MapPin,
} from "lucide-react";

import { Button } from "@/shared/components/ui/Button/Button";

import { AuthLayout } from "../../components/AuthLayout";
import { AuthHeader } from "../../components/AuthHeader";
import { InterestSelector } from "../../components/InterestSelector/InterestSelector";

interface PersonalizationPageProps {
  selectedInterests?: string[];
  selectedProvince?: string;

  onInterestsChange?: (
    interests: string[],
  ) => void;

  onProvinceChange?: (
    province: string,
  ) => void;

  onContinue?: () => void;

  isLoading?: boolean;
}

export function PersonalizationPage({
  selectedInterests = [],
  selectedProvince = "",

  onInterestsChange,
  onProvinceChange,

  onContinue,

  isLoading = false,
}: PersonalizationPageProps) {
  const canContinue =
    selectedInterests.length > 0;

  return (
    <AuthLayout>
      <div className="flex min-h-full flex-col">

        {/* =====================================================
            HEADER
        ====================================================== */}

        <AuthHeader step={3} totalSteps={3} />

        {/* =====================================================
            MAIN
        ====================================================== */}

        <main
          className="
            flex
            flex-1
            justify-center
            px-4
            py-8

            sm:px-6
            sm:py-10
          "
        >
          <div className="w-full max-w-2xl">

            {/* =================================================
                INTRODUCTION
            ================================================= */}

            <div className="text-center">

              <div
                className="
                  mx-auto
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-xl
                  bg-emerald-50
                  text-emerald-700
                "
              >
                <Compass className="h-5 w-5" />
              </div>

              <p
                className="
                  mt-5
                  text-xs
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-emerald-700
                "
              >
                Votre parcours
              </p>

              <h1
                className="
                  mt-2
                  text-2xl
                  font-bold
                  tracking-tight
                  text-[var(--heritia-blue)]

                  sm:text-3xl
                "
              >
                Personnalisons votre aventure
              </h1>

              <p
                className="
                  mx-auto
                  mt-3
                  max-w-xl
                  text-sm
                  leading-6
                  text-slate-500

                  sm:text-base
                  sm:leading-7
                "
              >
                Dites-nous ce qui vous intéresse.
                HERITIA pourra ainsi vous proposer
                un parcours de découverte qui
                correspond davantage à vos envies.
              </p>
            </div>

            {/* =================================================
                INTERESTS
            ================================================= */}

            <section className="mt-9">

              <div className="mb-4">
                <h2
                  className="
                    text-base
                    font-semibold
                    text-slate-900
                  "
                >
                  Qu'aimeriez-vous découvrir ?
                </h2>

                <p
                  className="
                    mt-1
                    text-xs
                    leading-5
                    text-slate-500
                  "
                >
                  Sélectionnez au moins un centre
                  d'intérêt.
                </p>
              </div>

              <InterestSelector
                selectedInterests={
                  selectedInterests
                }
                onChange={onInterestsChange ?? (() => {})}
              />
            </section>

            {/* =================================================
                PROVINCE
            ================================================= */}

            <section className="mt-8">

              <div className="mb-4">
                <div
                  className="
                    flex
                    items-center
                    gap-2
                  "
                >
                  <MapPin
                    className="
                      h-4
                      w-4
                      text-emerald-700
                    "
                  />

                  <h2
                    className="
                      text-base
                      font-semibold
                      text-slate-900
                    "
                  >
                    Votre province d'origine
                  </h2>

                  <span
                    className="
                      text-xs
                      font-normal
                      text-slate-400
                    "
                  >
                    (optionnel)
                  </span>
                </div>

                <p
                  className="
                    mt-1
                    text-xs
                    leading-5
                    text-slate-500
                  "
                >
                  Cette information nous aide à
                  mieux mettre en valeur les
                  richesses de chaque région.
                </p>
              </div>

              <select
                value={selectedProvince}
                onChange={(event) =>
                  onProvinceChange?.(
                    event.target.value,
                  )
                }
                className="
                  h-11
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  text-sm
                  text-slate-900
                  outline-none
                  transition-all

                  focus:border-emerald-500
                  focus:ring-2
                  focus:ring-emerald-500/10
                "
              >
                <option value="">
                  Sélectionnez votre province
                </option>

                <option value="kinshasa">
                  Kinshasa
                </option>

                <option value="kongo-central">
                  Kongo-Central
                </option>

                <option value="kwango">
                  Kwango
                </option>

                <option value="kwilu">
                  Kwilu
                </option>

                <option value="mai-ndombe">
                  Mai-Ndombe
                </option>

                <option value="kasai">
                  Kasaï
                </option>

                <option value="kasai-central">
                  Kasaï-Central
                </option>

                <option value="kasai-oriental">
                  Kasaï-Oriental
                </option>

                <option value="lomami">
                  Lomami
                </option>

                <option value="sankuru">
                  Sankuru
                </option>

                <option value="maniema">
                  Maniema
                </option>

                <option value="south-kivu">
                  Sud-Kivu
                </option>

                <option value="north-kivu">
                  Nord-Kivu
                </option>

                <option value="ituri">
                  Ituri
                </option>

                <option value="haut-uele">
                  Haut-Uele
                </option>

                <option value="bas-uele">
                  Bas-Uele
                </option>

                <option value="tshopo">
                  Tshopo
                </option>

                <option value="mongala">
                  Mongala
                </option>

                <option value="north-ubangi">
                  Nord-Ubangi
                </option>

                <option value="south-ubangi">
                  Sud-Ubangi
                </option>

                <option value="equateur">
                  Équateur
                </option>

                <option value="tanganyika">
                  Tanganyika
                </option>

                <option value="haut-lomami">
                  Haut-Lomami
                </option>

                <option value="lualaba">
                  Lualaba
                </option>

                <option value="haut-katanga">
                  Haut-Katanga
                </option>
              </select>
            </section>

            {/* =================================================
                CONTINUE
            ================================================= */}

            <Button
              type="button"
              onClick={onContinue}
              disabled={
                !canContinue ||
                isLoading
              }
              className="
                mt-9
                w-full
              "
            >
              {isLoading
                ? "Préparation de votre parcours..."
                : "Continuer"}

              {!isLoading && (
                <ArrowRight className="h-4 w-4" />
              )}
            </Button>

            {/* =================================================
                PRIVACY NOTE
            ================================================= */}

            <p
              className="
                mx-auto
                mt-4
                max-w-lg
                text-center
                text-[11px]
                leading-5
                text-slate-400
              "
            >
              Vous pourrez modifier vos préférences
              à tout moment depuis votre profil.
            </p>
          </div>
        </main>
      </div>
    </AuthLayout>
  );
}
