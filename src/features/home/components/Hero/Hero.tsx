import { ArrowRight, Play, Users } from "lucide-react";

import heritiaWaterfallImage from "@/assets/images/heritia-waterfall.jpg";
import deerImage from "@/assets/images/deer.jpg";
import artImage from "@/assets/images/art.jpg";
import historical from "@/assets/images/african-culture.jpg";
import woman from "@/assets/images/say.jpg";
import { SafeImage } from "@/shared/components/media/SafeImage";

interface HeroProps {
  onExplore?: () => void;
  onDiscover?: () => void;
}

export function Hero({ onExplore, onDiscover }: HeroProps) {
  return (
    <section
      className="
    relative
    overflow-hidden
    bg-white
  "
    >
      {/* =====================================================
      HERO BACKGROUND
      White + subtle green + warm yellow
  ====================================================== */}

      <div
        className="
      pointer-events-none
      absolute
      inset-0
      bg-linear-to-br
      from-white
      via-white
      to-emerald-50/70
    "
      />

      {/* Soft green atmosphere */}

      <div
        className="
      pointer-events-none
      absolute
      -left-32
      top-10
      h-96
      w-96
      rounded-full
      bg-emerald-500/8
      blur-3xl
    "
      />

      <div
        className="
      pointer-events-none
      absolute
      -right-30
      -top-25
      h-96
      w-96
      rounded-full
      bg-emerald-600/7
      blur-3xl
    "
      />

      {/* Warm yellow / heritage atmosphere */}

      <div
        className="
      pointer-events-none
      absolute
      -bottom-30
      left-[38%]
      h-80
      w-80
      rounded-full
      bg-amber-300/8
      blur-3xl
    "
      />

      {/* Subtle warm glow */}

      <div
        className="
      pointer-events-none
      absolute
      right-[20%]
      bottom-0
      h-64
      w-64
      rounded-full
      bg-yellow-200/10
      blur-3xl
    "
      />

      {/* =====================================================
      MAIN CONTENT
  ====================================================== */}

      <div
        className="
      relative
      mx-auto
      grid
      min-h-155
      max-w-7xl
      items-center
      gap-14
      px-4
      pb-14
      pt-10

      sm:px-6
      sm:pb-16
      sm:pt-12

      lg:grid-cols-[0.95fr_1.05fr]
      lg:gap-12
      lg:px-8
      lg:pb-18
      lg:pt-12
    "
      >
        {/* =================================================
            TEXT
        ================================================= */}

        <div
          className="
            relative
            z-20
            max-w-xl
          "
        >
          {/* Small green accent */}

          <div
            className="
              mb-4
              flex
              items-center
              gap-2
            "
          >
            <span
              className="
                h-1.5
                w-1.5
                rounded-full
                bg-emerald-700
              "
            />

            <span
              className="
                h-px
                w-8
                bg-emerald-700/40
              "
            />
          </div>

          {/* =================================================
              EYEBROW
          ================================================= */}

          <span
            className="
              inline-flex
              rounded-full
              border
              border-emerald-700/20
              bg-emerald-50/70
              px-4
              py-1.5
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.16em]
              text-emerald-800
            "
          >
            PRÉSERVER
            <span className="mx-1.5 text-emerald-400">•</span>
            TRANSMETTRE
            <span className="mx-1.5 text-emerald-400">•</span>
            INSPIRER
          </span>

          {/* =================================================
              TITLE
          ================================================= */}

          <h1
            className="
              mt-7
              max-w-lg
              text-3xl
              font-bold
              leading-[1.08]
              tracking-tight
              text-black

              sm:text-4xl

              lg:text-[2.6rem]

              xl:text-[2.9rem]
            "
          >
            Redécouvrez l'histoire et le patrimoine de la République
            Démocratique du Congo.
          </h1>

          {/* =================================================
              DESCRIPTION
          ================================================= */}

          <p
            className="
              mt-6
              max-w-lg
              text-[15px]
              leading-7
              text-black

              sm:text-base
            "
          >
            Explorez des siècles d'histoire, des royaumes, des personnages, des
            traditions et des lieux emblématiques grâce à une plateforme
            interactive conçue pour transmettre notre mémoire collective.
          </p>

          {/* =================================================
              ACTIONS
          ================================================= */}

          <div
            className="
              mt-7
              flex
              flex-col
              gap-3

              sm:flex-row
            "
          >
            {/* Explore */}

            <button
              type="button"
              onClick={onExplore}
              className="
                inline-flex
                h-11
                items-center
                justify-center
                gap-2.5
                rounded-full
                bg-emerald-700
                px-5
                text-sm
                font-semibold
                text-white
                shadow-md
                shadow-emerald-900/10
                transition-all
                duration-200

                hover:-translate-y-0.5
                hover:bg-emerald-800
                hover:shadow-lg
              "
            >
              Explorer maintenant
              <ArrowRight className="h-4 w-4" />
            </button>

            {/* Discover */}

            <button
              type="button"
              onClick={onDiscover}
              className="
                inline-flex
                h-11
                items-center
                justify-center
                gap-2.5
                rounded-full
                border
                border-slate-300
                bg-white
                px-5
                text-sm
                font-semibold
                text-black
                transition-all
                duration-200

                hover:-translate-y-0.5
                hover:border-slate-400
                hover:bg-slate-50
                hover:shadow-md
              "
            >
              Découvrir HERITIA
              <Play className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* =================================================
    VISUAL COLLAGE
================================================= */}

        <div
          className="
    relative
    min-h-105

    sm:min-h-115

    lg:min-h-125
  "
        >
          {/* =================================================
      MAIN IMAGE
  ================================================= */}

          <div
            className="
      absolute
      right-[20%]
      top-0

      h-52
      w-[50%]

      overflow-hidden
      rounded-3xl

      shadow-xl
      shadow-slate-900/10

      sm:h-56

      lg:top-2
      lg:h-60
    "
          >
            <SafeImage
              src={deerImage}
              alt="Deux antilopes dans un paysage verdoyant"
              className="
        h-full
        w-full
        object-cover
      "
            />
          </div>

          {/* =================================================
      WATERFALL
  ================================================= */}

          <div
            className="
      absolute
      right-[2%]
      top-4

      h-28
      w-[21%]

      overflow-hidden
      rounded-2xl

      shadow-lg
      shadow-slate-900/10

      sm:h-30

      lg:top-6
      lg:h-32
    "
          >
            <SafeImage
              src={heritiaWaterfallImage}
              alt="Paysage naturel du Congo"
              className="
        h-full
        w-full
        object-cover
      "
            />
          </div>

          {/* =================================================
      CULTURAL OBJECT
  ================================================= */}

          <div
            className="
      absolute
      right-[1%]
      top-36

      h-40
      w-[21%]

      overflow-hidden
      rounded-2xl

      shadow-lg
      shadow-slate-900/10

      sm:top-38
      sm:h-44

      lg:top-40
      lg:h-48
    "
          >
            <SafeImage
              src={historical}
              alt="Objet du patrimoine congolais"
              className="
        h-full
        w-full
        object-cover
      "
            />
          </div>

          {/* =================================================
      HISTORICAL SCENE
  ================================================= */}

          <div
            className="
      absolute
      left-[8%]
      top-34

      h-36
      w-[49%]

      overflow-hidden
      rounded-3xl

      shadow-xl
      shadow-slate-900/10

      sm:top-36
      sm:h-40

      lg:top-38
      lg:h-44
    "
          >
            <SafeImage
              src={woman}
              alt="Histoire et patrimoine du Congo"
              className="
        h-full
        w-full
        object-cover
      "
            />
          </div>

          {/* =================================================
      SMALL IMAGE
  ================================================= */}

          <div
            className="
      absolute
      left-[1%]
      top-14

      h-22
      w-[17%]

      overflow-hidden
      rounded-2xl

      shadow-lg
      shadow-slate-900/10

      sm:top-16
      sm:h-24

      lg:top-18
      lg:h-26
    "
          >
            <SafeImage
              src={artImage}
              alt="Sculpture présentée dans un espace culturel"
              className="
        h-full
        w-full
        object-cover
        object-[65%_center]
      "
            />
          </div>

          {/* =================================================
    COMMUNITY CARD
================================================= */}

          <div
            className="
    absolute
    bottom-0
    right-[5%]
    z-20

    w-[72%]
    max-w-sm

    rounded-3xl
    border
    border-slate-100

    bg-white

    p-3.5

    shadow-xl
    shadow-slate-900/10

    sm:right-[8%]
    sm:w-[52%]
    sm:p-4

    lg:bottom-1
    lg:right-[10%]
    lg:w-[50%]
  "
          >
            <h2
              className="
      text-sm
      font-bold
      leading-tight
      text-black

      sm:text-base
    "
            >
              Patrimoine vivant,
              <br />
              fierté éternelle.
            </h2>

            <p
              className="
      mt-2
      max-w-full
      text-xs
      leading-5
      text-black

      sm:text-sm
    "
            >
              Rejoignez des milliers de personnes qui préservent et partagent
              notre héritage.
            </p>

            <div
              className="
      mt-3
      flex
      min-w-0
      items-center
      justify-between
      gap-2
    "
            >
              {/* Avatars + members */}

              <div
                className="
        flex
        min-w-0
        items-center
      "
              >
                <div
                  className="
          flex
          shrink-0
          -space-x-2
        "
                >
                  {["A", "B", "C", "D"].map((avatar) => (
                    <span
                      key={avatar}
                      className="
              flex
              h-6
              w-6
              shrink-0
              items-center
              justify-center
              rounded-full
              border-2
              border-white
              bg-emerald-100
              text-[9px]
              font-bold
              text-black

              sm:h-7
              sm:w-7
              sm:text-[10px]
            "
                    >
                      {avatar}
                    </span>
                  ))}
                </div>

                <span
                  className="
          ml-2
          min-w-0
          truncate
          text-[10px]
          text-black

          sm:ml-3
          sm:text-xs
        "
                >
                  +12K membres
                </span>
              </div>

              {/* Community icon */}

              <span
                className="
        flex
        h-8
        w-8
        shrink-0
        items-center
        justify-center
        rounded-full
        border
        border-emerald-200
        text-black
      "
              >
                <Users className="h-4 w-4" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
