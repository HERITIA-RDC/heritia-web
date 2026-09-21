import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { useLocation } from "react-router-dom";
import { AUTH_CONTENT } from "../../data/auth-content";
import peopleImage from "@/assets/images/people.jpg";
import loveImage from "@/assets/images/love.jpg";
import youngImage from "@/assets/images/young.jpg";
import sayImage from "@/assets/images/say.jpg";
import womenImage from "@/assets/images/womenC.jpg";
import biodiversityImage from "@/assets/images/bio2.jpg";
import cultureImage from "@/assets/images/culture.jpg";

interface AuthLayoutProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  maxWidth?: "sm" | "md" | "lg" | "xl";
  showBackground?: boolean;
  [key: string]: unknown;
}

const maxWidthClasses = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
};

type AuthPage = keyof typeof AUTH_CONTENT;

const routePageNames: Record<string, AuthPage> = {
  "verify-email": "verifyEmail",
  "first-login": "firstLogin",
  "account-created": "accountCreated",
};

// Chaque étape du parcours d'authentification garde son propre visuel,
// tandis que le panneau et les textes restent pilotés par le même layout.
const pageImages: Record<AuthPage, { src: string; alt: string }> = {
  welcome: {
    src: peopleImage,
    alt: "Silhouettes en mouvement au coucher du soleil",
  },
  register: {
    src: loveImage,
    alt: "Une femme et une enfant partagent un moment de joie",
  },
  login: {
    src: youngImage,
    alt: "Portrait d'une enfant dans un environnement verdoyant",
  },
  verifyEmail: {
    src: sayImage,
    alt: "Portrait d'une femme",
  },
  firstLogin: {
    src: womenImage,
    alt: "Deux femmes souriantes réunies",
  },
  personalization: {
    src: biodiversityImage,
    alt: "Caméléon dans un environnement naturel",
  },
  accountCreated: {
    src: cultureImage,
    alt: "Expression culturelle lors d'un rassemblement",
  },
};

export function AuthLayout({
  children,
  className,
  contentClassName,
  maxWidth = "md",
  showBackground = true,
}: AuthLayoutProps) {
  const location = useLocation();
  const routeSegment = location.pathname.split("/").pop() ?? "welcome";
  const page =
    routePageNames[routeSegment] ??
    (routeSegment in AUTH_CONTENT ? (routeSegment as AuthPage) : "welcome");
  const scene = AUTH_CONTENT[page];
  const image = pageImages[page];
  return (
    <main
      className={cn(
        `
          relative
          flex
          min-h-screen
          w-full
          items-center
          justify-center
          overflow-x-hidden
          px-4
          py-8

          sm:px-6
          sm:py-10

          lg:px-8
        `,
        showBackground && "bg-[#F8FAF8]",
        className,
      )}
    >
      {/* ================================================
          SUBTLE BACKGROUND DECORATION
      ================================================= */}

      {showBackground && (
        <>
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              -left-32
              -top-32
              h-72
              w-72
              rounded-full
              bg-emerald-100/50
              blur-3xl
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              -bottom-40
              -right-32
              absolute
              h-80
              w-80
              rounded-full
              bg-emerald-50
              blur-3xl
            "
          />
        </>
      )}

      {/* ================================================
          CONTENT
      ================================================= */}

      <div className="relative z-10 grid w-full max-w-7xl overflow-hidden rounded-3xl bg-white shadow-xl lg:min-h-[min(760px,calc(100vh-4rem))] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <aside className="relative hidden min-h-[600px] overflow-hidden bg-emerald-950 text-white lg:flex lg:flex-col lg:justify-end">
          <img
            src={image.src}
            alt={image.alt}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/45 to-transparent" />
          <div className="relative p-10 xl:p-14">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
              HERITIA RDC
            </p>
            <h2 className="max-w-lg text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
              {scene.title}
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-emerald-50">
              {scene.subtitle}
            </p>
          </div>
        </aside>
        <div
          className={cn(
            `
            relative
            z-10
            w-full
          `,
            maxWidthClasses[maxWidth],
            "mx-auto min-w-0 lg:max-w-[560px] lg:overflow-y-auto",
            contentClassName,
          )}
        >
          {children}
        </div>
      </div>
    </main>
  );
}
