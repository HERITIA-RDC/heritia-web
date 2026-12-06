import {
  ArrowUpRight,
  BookOpen,
  Mail,
  MapPin,
  Shield,
  Users,
} from "lucide-react";

import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

import { Link } from "react-router-dom";

import { cn } from "@/shared/utils/cn";

import { LogoMark } from "@/shared/components/brand/LogoMark";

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
export function Footer({ className }: FooterProps) {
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
      label: "Expéditions",
      href: "/expeditions",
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
      href: "/reseaux-sociaux/facebook",
      icon: SiFacebook,
    },
    {
      label: "X",
      href: "/reseaux-sociaux/x",
      icon: SiX,
    },
    {
      label: "Instagram",
      href: "/reseaux-sociaux/instagram",
      icon: SiInstagram,
    },
    {
      label: "YouTube",
      href: "/reseaux-sociaux/youtube",
      icon: SiYoutube,
    },
  ];

  return (
    <footer
      className={cn(
        `
        relative
        overflow-hidden

        bg-[var(--heritia-blue)]

        text-white
        `,
        className,
      )}
    >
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
                focus-visible:ring-white
                focus-visible:ring-offset-2
                focus-visible:ring-offset-[var(--heritia-blue)]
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

                  shadow-sm
                  shadow-black/10
                "
              >
                <LogoMark
                  variant="white"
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

                    text-[var(--heritia-blue-on-muted)]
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

                text-white/70
              "
            >
              La plateforme dédiée à la préservation, à la transmission et à la
              valorisation du patrimoine historique et culturel de la République
              Démocratique du Congo.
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
                  <Link
                    key={social.label}
                    to={social.href}
                    aria-label={social.label}
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center

                      rounded-full

                      border
                      border-white/20

                      bg-white/5

                      text-white/80

                      transition-all
                      duration-200

                      hover:border-white/60
                      hover:bg-white/10
                      hover:text-white

                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-white
                    "
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </Link>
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
                <FooterLink key={link.label} href={link.href}>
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

            <nav aria-label="Ressources" className="flex flex-col gap-3">
              {resourceLinks.map((link) => (
                <FooterLink key={link.label} href={link.href}>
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

                  text-white/70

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
                    text-[var(--heritia-blue-on-muted)]
                  "
                />

                <span>contact@heritia-rdc.com</span>
              </a>

              <div
                className="
                  flex
                  items-start
                  gap-3

                  text-sm

                  text-white/70
                "
              >
                <MapPin
                  className="
                    mt-0.5
                    h-4
                    w-4
                    shrink-0
                    text-[var(--heritia-blue-on-muted)]
                  "
                />

                <span>
                  République
                  <br />
                  Démocratique du Congo
                </span>
              </div>

              <Link
                to="/reseaux-sociaux"
                className="
                  inline-flex
                  items-center
                  gap-2

                  text-sm
                  font-medium

                  text-[var(--heritia-blue-on-muted)]

                  transition-colors

                  hover:text-white
                "
              >
                Réseaux sociaux
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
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
                border-white/15

                bg-white/5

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

                    bg-white/10

                    text-white/75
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

                      text-white/65
                    "
                  >
                    Avec le soutien de la communauté pour préserver notre
                    héritage.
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

                  text-white/60
                "
              >
                <Users className="h-3.5 w-3.5" />

                <span>Mémoire collective</span>
              </div>

              <div
                className="
                  flex
                  items-center
                  gap-2

                  text-xs

                  text-white/60
                "
              >
                <Shield className="h-3.5 w-3.5" />

                <span>Patrimoine préservé</span>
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
          border-white/15

          bg-[var(--heritia-blue-deep)]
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
              text-white/50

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

              text-white/70
            "
          >
            <span>Notre mémoire nous appartient, préservons-la ensemble.</span>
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

function FooterLink({ href, children }: FooterLinkProps) {
  return (
    <Link
      to={href}
      className="
        group

        inline-flex
        w-fit
        items-center

        text-sm

        text-white/65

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
