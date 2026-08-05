/* eslint-disable react-hooks/exhaustive-deps */
import {
  ArrowRight,
  Clock3,
  Search as SearchIcon,
  X,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import { useNavbar } from "../use-navbar";

interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: string;
  href: string;
}

const searchResults: SearchResult[] = [
  {
    id: "history",
    title: "Histoire de la RDC",
    description:
      "Découvrez les grandes périodes qui ont marqué l'histoire du Congo.",
    category: "Histoire",
    href: "/explorer/histoire",
  },
  {
    id: "kingdoms",
    title: "Royaumes du Congo",
    description:
      "Explorez les royaumes et civilisations qui ont façonné le Congo.",
    category: "Civilisations",
    href: "/explorer/royaumes",
  },
  {
    id: "peoples",
    title: "Peuples de la RDC",
    description:
      "Découvrez la diversité des peuples et communautés congolaises.",
    category: "Peuples",
    href: "/explorer/peuples",
  },
  {
    id: "culture",
    title: "Culture congolaise",
    description:
      "Explorez les traditions, arts, langues et expressions culturelles.",
    category: "Culture",
    href: "/explorer/cultures",
  },
];

const recentSearches = [
  "Royaume Kongo",
  "Indépendance",
  "Peuples de la RDC",
];

export function SearchOverlay() {
  const {
    searchOpen,
    setSearchOpen,
  } = useNavbar();

  const [query, setQuery] = useState("");

  const inputRef =
    useRef<HTMLInputElement>(null);

  /*
   * ============================================================
   * FERMER LA RECHERCHE
   * ============================================================
   *
   * On centralise la fermeture ici afin de :
   * - vider la recherche ;
   * - fermer l'overlay ;
   * - éviter un setState() dans un useEffect.
   */
  function handleCloseSearch() {
    setQuery("");
    setSearchOpen(false);
  }

  /*
   * ============================================================
   * FOCUS AUTOMATIQUE
   * ============================================================
   */
  useEffect(() => {
    if (!searchOpen) {
      return;
    }

    const timeout = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 100);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [searchOpen]);

  /*
   * ============================================================
   * ESCAPE + CMD/CTRL K
   * ============================================================
   */
  useEffect(() => {
    function handleKeyboard(event: KeyboardEvent) {
      const isShortcut =
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k";

      if (isShortcut) {
        event.preventDefault();
        setSearchOpen(true);
        return;
      }

      if (
        event.key === "Escape" &&
        searchOpen
      ) {
        event.preventDefault();
        handleCloseSearch();
      }
    }

    document.addEventListener(
      "keydown",
      handleKeyboard,
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyboard,
      );
    };
  }, [searchOpen, setSearchOpen]);

  /*
   * ============================================================
   * OVERLAY FERMÉ
   * ============================================================
   */
  if (!searchOpen) {
    return null;
  }

  const normalizedQuery =
    query.trim().toLowerCase();

  const filteredResults =
    normalizedQuery.length === 0
      ? []
      : searchResults.filter((result) =>
          `${result.title} ${result.description} ${result.category}`
            .toLowerCase()
            .includes(normalizedQuery),
        );

  const showRecent =
    normalizedQuery.length === 0;

  return (
    <div
      className="
        fixed
        inset-0
        z-100
      "
    >
      {/* ========================================================
          BACKDROP
      ======================================================== */}
      <button
        type="button"
        aria-label="Fermer la recherche"
        onClick={handleCloseSearch}
        className="
          absolute
          inset-0

          cursor-default

          bg-slate-950/20

          backdrop-blur-sm
        "
      />

      {/* ========================================================
          SEARCH PANEL
      ======================================================== */}
      <div
        className="
          relative
          mx-auto

          mt-4

          w-[calc(100%-2rem)]

          max-w-3xl

          overflow-hidden

          rounded-3xl

          border
          border-slate-200/80

          bg-white/95

          shadow-[0_24px_80px_rgba(15,23,42,0.18)]

          backdrop-blur-xl

          sm:mt-6
          sm:w-[calc(100%-3rem)]
        "
      >
        {/* ======================================================
            SEARCH INPUT
        ====================================================== */}
        <div
          className="
            flex
            items-center
            gap-3

            border-b
            border-slate-200/80

            px-5
            py-4
          "
        >
          <SearchIcon
            className="
              h-5
              w-5
              shrink-0

              text-emerald-600
            "
          />

          <input
            ref={inputRef}
            value={query}
            onChange={(event) =>
              setQuery(event.target.value)
            }
            placeholder="Rechercher une histoire, un royaume..."
            className="
              min-w-0
              flex-1

              bg-transparent

              text-base
              font-medium

              text-slate-800

              outline-none

              placeholder:text-slate-400
            "
          />

          <button
            type="button"
            onClick={handleCloseSearch}
            aria-label="Fermer"
            className="
              flex
              h-8
              w-8
              shrink-0
              items-center
              justify-center

              rounded-full

              text-slate-400

              transition-colors
              duration-200

              hover:bg-slate-100
              hover:text-slate-700

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-emerald-500
            "
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* ======================================================
            CONTENT
        ====================================================== */}
        <div
          className="
            max-h-[calc(100vh-180px)]

            overflow-y-auto

            p-4
            sm:p-5
          "
        >
          {/* ====================================================
              RECENT SEARCHES
          ==================================================== */}
          {showRecent && (
            <section>
              <div
                className="
                  mb-3

                  flex
                  items-center
                  gap-2

                  px-2
                "
              >
                <Clock3
                  className="
                    h-4
                    w-4

                    text-emerald-600
                  "
                />

                <h2
                  className="
                    text-xs
                    font-bold

                    uppercase
                    tracking-widest

                    text-emerald-700
                  "
                >
                  Recherches récentes
                </h2>
              </div>

              <div className="space-y-1">
                {recentSearches.map(
                  (search) => (
                    <button
                      key={search}
                      type="button"
                      onClick={() =>
                        setQuery(search)
                      }
                      className="
                        group

                        flex
                        w-full
                        items-center
                        justify-between

                        rounded-xl

                        px-3
                        py-3

                        text-left

                        transition-colors
                        duration-200

                        hover:bg-emerald-50
                      "
                    >
                      <span
                        className="
                          text-sm
                          font-medium

                          text-slate-700

                          transition-colors

                          group-hover:text-emerald-700
                        "
                      >
                        {search}
                      </span>

                      <ArrowRight
                        className="
                          h-4
                          w-4

                          text-slate-300

                          transition-all

                          group-hover:translate-x-1
                          group-hover:text-emerald-600
                        "
                      />
                    </button>
                  ),
                )}
              </div>
            </section>
          )}

          {/* ====================================================
              SEARCH RESULTS
          ==================================================== */}
          {normalizedQuery.length > 0 && (
            <section>
              {filteredResults.length > 0 ? (
                <>
                  <div
                    className="
                      mb-3

                      px-2
                    "
                  >
                    <p
                      className="
                        text-xs
                        font-bold

                        uppercase
                        tracking-widest

                        text-emerald-700
                      "
                    >
                      Résultats
                    </p>
                  </div>

                  <div className="space-y-1">
                    {filteredResults.map(
                      (result) => (
                        <a
                          key={result.id}
                          href={result.href}
                          onClick={handleCloseSearch}
                          className="
                            group

                            flex
                            items-start
                            justify-between
                            gap-4

                            rounded-xl

                            px-3
                            py-3.5

                            transition-colors
                            duration-200

                            hover:bg-emerald-50
                          "
                        >
                          <div
                            className="
                              min-w-0
                            "
                          >
                            <span
                              className="
                                mb-1

                                block

                                text-[11px]
                                font-bold

                                uppercase
                                tracking-wider

                                text-emerald-600
                              "
                            >
                              {result.category}
                            </span>

                            <span
                              className="
                                block

                                text-sm
                                font-semibold

                                text-slate-800

                                transition-colors

                                group-hover:text-emerald-700
                              "
                            >
                              {result.title}
                            </span>

                            <span
                              className="
                                mt-1

                                block

                                text-xs
                                leading-relaxed

                                text-slate-500
                              "
                            >
                              {result.description}
                            </span>
                          </div>

                          <ArrowRight
                            className="
                              mt-1

                              h-4
                              w-4
                              shrink-0

                              text-slate-300

                              transition-all

                              group-hover:translate-x-1
                              group-hover:text-emerald-600
                            "
                          />
                        </a>
                      ),
                    )}
                  </div>
                </>
              ) : (
                <div
                  className="
                    flex
                    flex-col
                    items-center
                    justify-center

                    px-6
                    py-12

                    text-center
                  "
                >
                  <div
                    className="
                      mb-4

                      flex
                      h-12
                      w-12
                      items-center
                      justify-center

                      rounded-2xl

                      bg-emerald-50

                      text-emerald-600
                    "
                  >
                    <SearchIcon className="h-5 w-5" />
                  </div>

                  <h2
                    className="
                      text-sm
                      font-semibold

                      text-slate-800
                    "
                  >
                    Aucun résultat trouvé
                  </h2>

                  <p
                    className="
                      mt-1

                      max-w-sm

                      text-xs
                      leading-relaxed

                      text-slate-500
                    "
                  >
                    Essayez avec un autre mot-clé
                    ou recherchez une période,
                    une personne, un royaume ou
                    un lieu.
                  </p>
                </div>
              )}
            </section>
          )}
        </div>

        {/* ======================================================
            FOOTER
        ====================================================== */}
        <div
          className="
            hidden

            border-t
            border-slate-200/80

            bg-slate-50/70

            px-5
            py-3

            sm:flex
            sm:items-center
            sm:justify-between
          "
        >
          <span
            className="
              text-xs
              text-slate-400
            "
          >
            Recherche HERITIA
          </span>

          <div
            className="
              flex
              items-center
              gap-2

              text-[11px]
              text-slate-400
            "
          >
            <kbd
              className="
                rounded
                border
                border-slate-200
                bg-white
                px-1.5
                py-0.5
                font-medium
              "
            >
              ESC
            </kbd>

            <span>
              pour fermer
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}