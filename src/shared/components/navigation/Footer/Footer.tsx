import {
  ArrowUpRight,
  BookOpen,
  Mail,
  MapPin,
  Shield,
  Users,
} from "lucide-react";

import {
  SiFacebook,
  SiInstagram,
  SiX,
  SiYoutube,
} from "react-icons/si";

import { Link } from "react-router-dom";

import { cn } from "@/shared/utils/cn";

// Change uniquement le nom du fichier si ton logo porte un autre nom.
import heritiaLogo from "@/assets/images/logo-Herita3.ico";

interface FooterProps {
  className?: string;
}

/**
 * Footer principal de HERITIA.
 *
 * Le footer présente :
 * - l'identité de la plateforme ;
 * - les principales sections de navigation ;
 * - les ressources ;
 * - les informations de contact ;
 * - le projet "Le jeu de la mémoire" ;
 * - les réseaux sociaux ;
 * - les mentions légales.
 */
export function Footer({
  className,
}: FooterProps) {
  const navigationLinks = [
    {
      label: "Accueil",
      href: "/",
    },
    {
      label: "Explorer",
      href: "/explorer",
    },
    {
      label: "Chronologie",
      href: "/chronologie",
    },
    {
      label: "Musée",
      href: "/musee",
    },
    {
      label: "Articles",
      href: "/articles",
    },
    {
      label: "Communautés",
      href: "/communautes",
    },
  ];

  const resourceLinks = [
    {
      label: "À propos",
      href: "/a-propos",
    },
    {
      label: "Notre mission",
      href: "/mission",
    },
    {
      label: "FAQ",
      href: "/faq",
    },
    {
      label: "Documentation",
      href: "/documentation",
    },
    {
      label: "Conditions d'utilisation",
      href: "/conditions",
    },
    {
      label: "Politique de confidentialité",
      href: "/confidentialite",
    },
  ];

  const socialLinks = [
    {
      label: "Facebook",
      href: "#",
      icon: SiFacebook,
    },
    {
      label: "X",
      href: "#",
      icon: SiX,
    },
    {
      label: "Instagram",
      href: "#",
      icon: SiInstagram,
    },
    {
      label: "YouTube",
      href: "#",
      icon: SiYoutube,
    },
  ];

  return (
    <footer
      className={cn(
        `
        relative
        overflow-hidden

        bg-emerald-950

        text-white
        `,
        className,
      )}
    >
      {/* =====================================================
          DECORATIVE BACKGROUND
      ====================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          overflow-hidden
        "
      >
        <div
          className="
            absolute
            -right-40
            -top-40

            h-96
            w-96

            rounded-full

            bg-emerald-800/20

            blur-3xl
          "
        />

        <div
          className="
            absolute
            -bottom-48
            -left-40

            h-96
            w-96

            rounded-full

            bg-emerald-700/10

            blur-3xl
          "
        />
      </div>

      {/* =====================================================
          MAIN FOOTER
      ====================================================== */}

      <div
        className="
          relative
          mx-auto
          w-full
          max-w-7xl

          px-6
          py-14

          lg:px-8
          lg:py-16
        "
      >
        <div
          className="
            grid

            grid-cols-1

            gap-10

            sm:grid-cols-2

            lg:grid-cols-5
            lg:gap-8
          "
        >
          {/* =================================================
              BRAND
          ================================================== */}

          <div
            className="
              sm:col-span-2
              lg:col-span-1
            "
          >
            {/* Logo */}

            <Link
              to="/"
              aria-label="HERITIA - Accueil"
              className="
                inline-flex
                items-center
                gap-2.5

                outline-none

                focus-visible:ring-2
                focus-visible:ring-emerald-400
                focus-visible:ring-offset-2
                focus-visible:ring-offset-emerald-950
              "
            >
              <div
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center

                  overflow-hidden

                  rounded-xl

                  shadow-lg
                  shadow-emerald-950/20
                "
              >
                <img
                  src={heritiaLogo}
                  alt="HERITIA"
                  className="
                    h-11
                    w-11
                    object-contain
                  "
                />
              </div>

              <div className="flex items-baseline gap-1.5">
                <span
                  className="
                    text-xl
                    font-bold
                    tracking-tight
                  "
                >
                  HERITIA
                </span>

                <span
                  className="
                    text-xs
                    font-medium
                    tracking-wide

                    text-emerald-300
                  "
                >
                  RDC
                </span>
              </div>
            </Link>

            {/* Description */}

            <p
              className="
                mt-5
                max-w-xs

                text-sm
                leading-relaxed

                text-emerald-100/70
              "
            >
              La plateforme dédiée à la préservation,
              à la transmission et à la valorisation du
              patrimoine historique et culturel de la
              République Démocratique du Congo.
            </p>

            {/* Socials */}

            <div
              className="
                mt-6
                flex
                items-center
                gap-2
              "
            >
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center

                      rounded-full

                      border
                      border-emerald-700/70

                      bg-emerald-900/40

                      text-emerald-100

                      transition-all
                      duration-200

                      hover:border-emerald-400
                      hover:bg-emerald-700
                      hover:text-white

                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-emerald-400
                    "
                  >
                    <Icon
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* =================================================
              EXPLORER
          ================================================== */}

          <div>
            <h3
              className="
                mb-5

                text-sm
                font-bold

                text-white
              "
            >
              Explorer
            </h3>

            <nav
              aria-label="Navigation principale"
              className="flex flex-col gap-3"
            >
              {navigationLinks.map((link) => (
                <FooterLink
                  key={link.label}
                  href={link.href}
                >
                  {link.label}
                </FooterLink>
              ))}
            </nav>
          </div>

          {/* =================================================
              RESOURCES
          ================================================== */}

          <div>
            <h3
              className="
                mb-5

                text-sm
                font-bold

                text-white
              "
            >
              Ressources
            </h3>

            <nav
              aria-label="Ressources"
              className="flex flex-col gap-3"
            >
              {resourceLinks.map((link) => (
                <FooterLink
                  key={link.label}
                  href={link.href}
                >
                  {link.label}
                </FooterLink>
              ))}
            </nav>
          </div>

          {/* =================================================
              CONTACT
          ================================================== */}

          <div>
            <h3
              className="
                mb-5

                text-sm
                font-bold

                text-white
              "
            >
              Contact
            </h3>

            <div className="flex flex-col gap-4">
              <a
                href="mailto:contact@heritia-rdc.com"
                className="
                  group
                  flex
                  items-start
                  gap-3

                  text-sm

                  text-emerald-100/70

                  transition-colors

                  hover:text-white
                "
              >
                <Mail
                  className="
                    mt-0.5
                    h-4
                    w-4
                    shrink-0
                    text-emerald-400
                  "
                />

                <span>
                  contact@heritia-rdc.com
                </span>
              </a>

              <div
                className="
                  flex
                  items-start
                  gap-3

                  text-sm

                  text-emerald-100/70
                "
              >
                <MapPin
                  className="
                    mt-0.5
                    h-4
                    w-4
                    shrink-0
                    text-emerald-400
                  "
                />

                <span>
                  République
                  <br />
                  Démocratique du Congo
                </span>
              </div>

              <a
                href="#"
                className="
                  inline-flex
                  items-center
                  gap-2

                  text-sm
                  font-medium

                  text-emerald-300

                  transition-colors

                  hover:text-white
                "
              >
                Réseaux sociaux

                <ArrowUpRight
                  className="h-3.5 w-3.5"
                />
              </a>
            </div>
          </div>

          {/* =================================================
              PROJECT
          ================================================== */}

          <div>
            <h3
              className="
                mb-5

                text-sm
                font-bold

                text-white
              "
            >
              Projet
            </h3>

            <div
              className="
                rounded-2xl

                border
                border-emerald-800/70

                bg-emerald-900/40

                p-4
              "
            >
              <div
                className="
                  flex
                  items-start
                  gap-3
                "
              >
                <div
                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center

                    rounded-xl

                    bg-emerald-800

                    text-emerald-200
                  "
                >
                  <BookOpen className="h-5 w-5" />
                </div>

                <div>
                  <p
                    className="
                      text-sm
                      font-bold

                      text-white
                    "
                  >
                    Le jeu de la mémoire
                  </p>

                  <p
                    className="
                      mt-2

                      text-xs
                      leading-relaxed

                      text-emerald-100/65
                    "
                  >
                    Avec le soutien de la communauté
                    pour préserver notre héritage.
                  </p>
                </div>
              </div>
            </div>

            {/* Small project indicators */}

            <div
              className="
                mt-4
                flex
                flex-col
                gap-2
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-2

                  text-xs

                  text-emerald-100/60
                "
              >
                <Users className="h-3.5 w-3.5" />

                <span>
                  Mémoire collective
                </span>
              </div>

              <div
                className="
                  flex
                  items-center
                  gap-2

                  text-xs

                  text-emerald-100/60
                "
              >
                <Shield className="h-3.5 w-3.5" />

                <span>
                  Patrimoine préservé
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          BOTTOM BAR
      ====================================================== */}

      <div
        className="
          relative

          border-t
          border-emerald-800/70

          bg-emerald-950/80
        "
      >
        <div
          className="
            mx-auto
            flex
            w-full
            max-w-7xl

            flex-col
            items-center
            justify-between

            gap-3

            px-6
            py-5

            text-xs

            sm:flex-row
            sm:px-8
          "
        >
          <p
            className="
              text-center
              text-emerald-100/50

              sm:text-left
            "
          >
            © 2026 HERITIA-RDC. Tous droits réservés.
          </p>

          <div
            className="
              flex
              items-center
              gap-2

              text-center
              font-medium

              text-emerald-100/70
            "
          >
            <span>
              Notre mémoire nous appartient,
              préservons-la ensemble.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   FOOTER LINK
============================================================ */

interface FooterLinkProps {
  href: string;
  children: React.ReactNode;
}

function FooterLink({
  href,
  children,
}: FooterLinkProps) {
  return (
    <Link
      to={href}
      className="
        group

        inline-flex
        w-fit
        items-center

        text-sm

        text-emerald-100/65

        transition-colors
        duration-200

        hover:text-white
      "
    >
      <span>{children}</span>

      <ArrowUpRight
        className="
          ml-1

          h-3
          w-3

          opacity-0

          transition-all
          duration-200

          group-hover:translate-x-0.5
          group-hover:-translate-y-0.5
          group-hover:opacity-100
        "
      />
    </Link>
  );
}