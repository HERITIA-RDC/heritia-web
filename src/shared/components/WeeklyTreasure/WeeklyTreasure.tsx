import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CalendarDays,
  Clock3,
  Sparkles,
} from "lucide-react";

import { cn } from "@/shared/utils/cn";

export interface WeeklyTreasureData {
  id: string;

  title: string;

  description: string;

  image: string;

  category: {
    label: string;
  };

  readingTime: string;

  period?: string;

  summary: string;

  quickInfo: string[];

  href: string;

  featuredLabel?: string;
}

interface WeeklyTreasureProps {
  treasure: WeeklyTreasureData;

  className?: string;

  onDiscover?: (treasure: WeeklyTreasureData) => void;

  onFavorite?: (treasure: WeeklyTreasureData) => void;
  isFavorite?: boolean;
}

/**
 * Trésor de la semaine HERITIA.
 *
 * Structure desktop :
 *
 * ┌────────────────┬────────────────────┬──────────────────┐
 * │                │                    │                  │
 * │     IMAGE      │       CONTENU      │      RÉSUMÉ      │
 * │                │                    │                  │
 * │ ✨ Trésor       │ Titre              │ Résumé           │
 * │   de la semaine│ Description         │                  │
 * │                │ Métadonnées         │ Informations     │
 * │                │ Actions             │ rapides          │
 * │                │                    │                  │
 * └────────────────┴────────────────────┴──────────────────┘
 *
 * Sur mobile et tablette, les trois zones deviennent
 * verticales afin de conserver une bonne lisibilité.
 */
export function WeeklyTreasure({
  treasure,
  className,
  onDiscover,
  onFavorite,
  isFavorite = false,
}: WeeklyTreasureProps) {
  function handleDiscover() {
    onDiscover?.(treasure);
  }

  function handleFavorite() {
    onFavorite?.(treasure);
  }

  return (
    <section
      aria-labelledby={`weekly-treasure-${treasure.id}`}
      className={cn(
        `
        relative
        isolate

        overflow-hidden

        rounded-[1.5rem]

        bg-[#063f32]

        shadow-[0_18px_50px_rgba(6,63,50,0.18)]
         mx-auto
         w-[90%]
         max-w-7xl

         lg:w-[82%]
         xl:w-[80%]
        `,
        className,
      )}
    >
      {/* =====================================================
          DESKTOP / LARGE TABLET
          3 COLUMNS
      ====================================================== */}

      <div
        className="
          hidden

          lg:grid

          lg:grid-cols-[0.95fr_1.15fr_0.72fr]

          min-h-84
        "
      >
        {/* ===================================================
            COLUMN 1 — IMAGE
        ==================================================== */}

        <div
          className="
            relative
            min-h-84

            overflow-hidden
          "
        >
          <img
            src={treasure.image}
            loading="lazy"
            decoding="async"
            alt=""
            className="
              absolute
              inset-0

              h-full
              w-full

              object-cover
              object-center

              scale-[1.03]
            "
          />

          {/* Dark atmospheric overlay */}

          <div
            className="
              absolute
              inset-0

              bg-linear-to-t
              from-[#063f32]/45
              via-transparent
              to-transparent
            "
          />

          {/* Image → Green smoke */}

          <div
            className="
              absolute
              inset-y-0
              right-0

              w-[48%]

              bg-linear-to-r
              from-transparent
              via-[#063f32]/55
              to-[#063f32]
            "
          />

          {/* =================================================
              FEATURED BADGE
          ================================================== */}

          <div
            className="
              absolute
              left-5
              top-5

              z-10
            "
          >
            <span
              className="
                inline-flex
                items-center
                gap-1.5

                rounded-full

                border
                border-white/10

                bg-[#073f34]/90

                px-3
                py-1.5

                text-xs
                font-medium
                text-white

                shadow-lg

                backdrop-blur-md
              "
            >
              <Sparkles
                className="
                  h-3.5
                  w-3.5

                  text-amber-300
                "
              />

              {treasure.featuredLabel ?? "Trésor de la semaine"}
            </span>
          </div>
        </div>

        {/* ===================================================
            COLUMN 2 — MAIN CONTENT
        ==================================================== */}

        <div
          className="
            relative
            z-10

            flex
            min-w-0
            flex-col

            justify-center

            px-7
            py-8
          "
        >
          {/* Title */}

          <div>
            <h2
              id={`weekly-treasure-${treasure.id}`}
              className="
                text-2xl
                font-bold
                tracking-tight

                text-white

                xl:text-3xl
              "
            >
              {treasure.title}
            </h2>

            <p
              className="
                mt-2

                max-w-xl

                text-sm
                leading-6

                text-white/75
              "
            >
              {treasure.description}
            </p>
          </div>

          {/* =================================================
              METADATA
          ================================================== */}

          <div
            className="
              mt-5

              flex
              flex-wrap
              items-center

              gap-2
            "
          >
            {/* Category */}

            <span
              className="
                inline-flex
                items-center
                gap-1.5

                rounded-lg

                border
                border-white/10

                bg-white/5

                px-2.5
                py-1.5

                text-xs

                text-white/80
              "
            >
              <BookOpen
                className="
                  h-3.5
                  w-3.5
                "
              />

              {treasure.category.label}
            </span>

            {/* Reading time */}

            <span
              className="
                inline-flex
                items-center
                gap-1.5

                rounded-lg

                border
                border-white/10

                bg-white/5

                px-2.5
                py-1.5

                text-xs

                text-white/80
              "
            >
              <Clock3
                className="
                  h-3.5
                  w-3.5
                "
              />

              {treasure.readingTime}
            </span>

            {/* Period */}

            {treasure.period && (
              <span
                className="
                  inline-flex
                  items-center
                  gap-1.5

                  rounded-lg

                  border
                  border-white/10

                  bg-white/5

                  px-2.5
                  py-1.5

                  text-xs

                  text-white/80
                "
              >
                <CalendarDays
                  className="
                    h-3.5
                    w-3.5
                  "
                />

                {treasure.period}
              </span>
            )}
          </div>

          {/* =================================================
              ACTIONS
          ================================================== */}

          <div
            className="
              mt-5

              flex
              flex-wrap

              gap-2.5
            "
          >
            {/* Discover */}

            <button
              type="button"
              onClick={handleDiscover}
              className="
                inline-flex
                h-10

                items-center
                justify-center
                gap-2

                rounded-lg

                bg-emerald-500

                px-5

                text-sm
                font-semibold

                text-white

                shadow-sm

                transition-all
                duration-200

                hover:bg-emerald-400
                hover:shadow-md

                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-emerald-300
                focus-visible:ring-offset-2
                focus-visible:ring-offset-[#063f32]
              "
            >
              Découvrir
              <ArrowRight
                className="
                  h-4
                  w-4
                "
              />
            </button>

            {/* Favorite */}

            <button
              type="button"
              onClick={handleFavorite}
              aria-pressed={isFavorite}
              className="
                inline-flex
                h-10

                items-center
                justify-center
                gap-2

                rounded-lg

                border
                border-white/20

                bg-white/5

                px-4

                text-sm
                font-medium

                text-white

                transition-all
                duration-200

                hover:border-white/30
                hover:bg-white/10

                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-white/40
                focus-visible:ring-offset-2
                focus-visible:ring-offset-[#063f32]
              "
            >
              <Bookmark
                className="
                  h-4
                  w-4
                "
              />

              {isFavorite ? "Retirer de mes favoris" : "Ajouter à mes favoris"}
            </button>
          </div>
        </div>

        {/* ===================================================
            COLUMN 3 — SUMMARY
        ==================================================== */}

        <div
          className="
            relative
            z-10

            flex

            items-center

            px-5
            py-7

            pr-7
          "
        >
          <div
            className="
              w-full

              rounded-xl

              border
              border-white/10

              bg-[#0a5946]/45

              p-4
            "
          >
            {/* Summary */}

            <h3
              className="
                text-xs
                font-semibold

                text-amber-300
              "
            >
              Résumé
            </h3>

            <p
              className="
                mt-2

                text-xs
                leading-5

                text-white/70
              "
            >
              {treasure.summary}
            </p>

            {/* Quick information */}

            {treasure.quickInfo.length > 0 && (
              <div
                className="
                  mt-4
                "
              >
                <p
                  className="
                    text-xs
                    font-semibold

                    text-white
                  "
                >
                  Informations rapides
                </p>

                <ul
                  className="
                    mt-2

                    space-y-1.5
                  "
                >
                  {treasure.quickInfo.map((info) => (
                    <li
                      key={info}
                      className="
                          flex
                          items-center
                          gap-2

                          text-xs

                          text-white/65
                        "
                    >
                      <span
                        className="
                            h-1
                            w-1

                            shrink-0

                            rounded-full

                            bg-emerald-300
                          "
                      />

                      {info}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* =====================================================
          MOBILE + TABLET
          STACKED VERSION
      ====================================================== */}

      <div
        className="
          flex

          flex-col

          lg:hidden
        "
      >
        {/* ===================================================
            IMAGE
        ==================================================== */}

        <div
          className="
            relative

            h-60

            w-full

            overflow-hidden
          "
        >
          <img
            src={treasure.image}
            loading="lazy"
            decoding="async"
            alt=""
            className="
              h-full
              w-full

              object-cover
            "
          />

          {/* Bottom fusion */}

          <div
            className="
              absolute
              inset-x-0
              bottom-0

              h-32

              bg-linear-to-t
              from-[#063f32]
              via-[#063f32]/45
              to-transparent
            "
          />

          {/* Badge */}

          <div
            className="
              absolute
              left-5
              top-5
            "
          >
            <span
              className="
                inline-flex
                items-center
                gap-1.5

                rounded-full

                border
                border-white/10

                bg-[#073f34]/90

                px-3
                py-1.5

                text-xs
                font-medium

                text-white

                shadow-lg

                backdrop-blur-md
              "
            >
              <Sparkles
                className="
                  h-3.5
                  w-3.5

                  text-amber-300
                "
              />

              {treasure.featuredLabel ?? "Trésor de la semaine"}
            </span>
          </div>
        </div>

        {/* ===================================================
            MAIN CONTENT
        ==================================================== */}

        <div
          className="
            flex
            flex-col

            px-6
            pb-6

            sm:px-8
          "
        >
          {/* Title */}

          <h2
            id={`weekly-treasure-${treasure.id}-mobile`}
            className="
              text-2xl
              font-bold
              tracking-tight

              text-white
            "
          >
            {treasure.title}
          </h2>

          <p
            className="
              mt-2

              text-sm
              leading-6

              text-white/75
            "
          >
            {treasure.description}
          </p>

          {/* Metadata */}

          <div
            className="
              mt-5

              flex
              flex-wrap

              gap-2
            "
          >
            <span
              className="
                inline-flex
                items-center
                gap-1.5

                rounded-lg

                border
                border-white/10

                bg-white/5

                px-2.5
                py-1.5

                text-xs

                text-white/80
              "
            >
              <BookOpen className="h-3.5 w-3.5" />

              {treasure.category.label}
            </span>

            <span
              className="
                inline-flex
                items-center
                gap-1.5

                rounded-lg

                border
                border-white/10

                bg-white/5

                px-2.5
                py-1.5

                text-xs

                text-white/80
              "
            >
              <Clock3 className="h-3.5 w-3.5" />

              {treasure.readingTime}
            </span>

            {treasure.period && (
              <span
                className="
                  inline-flex
                  items-center
                  gap-1.5

                  rounded-lg

                  border
                  border-white/10

                  bg-white/5

                  px-2.5
                  py-1.5

                  text-xs

                  text-white/80
                "
              >
                <CalendarDays className="h-3.5 w-3.5" />

                {treasure.period}
              </span>
            )}
          </div>

          {/* Actions */}

          <div
            className="
              mt-5

              flex
              flex-wrap

              gap-2.5
            "
          >
            <button
              type="button"
              onClick={handleDiscover}
              className="
                inline-flex
                h-10

                items-center
                justify-center
                gap-2

                rounded-lg

                bg-emerald-500

                px-5

                text-sm
                font-semibold

                text-white
              "
            >
              Découvrir
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleFavorite}
              aria-pressed={isFavorite}
              className="
                inline-flex
                h-10

                items-center
                justify-center
                gap-2

                rounded-lg

                border
                border-white/20

                bg-white/5

                px-4

                text-sm
                font-medium

                text-white
              "
            >
              <Bookmark className="h-4 w-4" />

              {isFavorite ? "Retirer de mes favoris" : "Ajouter à mes favoris"}
            </button>
          </div>

          {/* =================================================
              SUMMARY
          ================================================== */}

          <div
            className="
              mt-6

              rounded-xl

              border
              border-white/10

              bg-[#0a5946]/45

              p-4
            "
          >
            <h3
              className="
                text-xs
                font-semibold

                text-amber-300
              "
            >
              Résumé
            </h3>

            <p
              className="
                mt-2

                text-xs
                leading-5

                text-white/70
              "
            >
              {treasure.summary}
            </p>

            {treasure.quickInfo.length > 0 && (
              <div className="mt-4">
                <p
                  className="
                    text-xs
                    font-semibold

                    text-white
                  "
                >
                  Informations rapides
                </p>

                <ul
                  className="
                    mt-2
                    space-y-1.5
                  "
                >
                  {treasure.quickInfo.map((info) => (
                    <li
                      key={info}
                      className="
                          flex
                          items-center
                          gap-2

                          text-xs

                          text-white/65
                        "
                    >
                      <span
                        className="
                            h-1
                            w-1
                            shrink-0

                            rounded-full

                            bg-emerald-300
                          "
                      />

                      {info}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
