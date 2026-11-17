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
import heritiaLogo from "@/assets/images/logo-Herita2.png";

interface AuthLayoutProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  showBackground?: boolean;
  [key: string]: unknown;
}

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
          p-5
          lg:p-7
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
              -left-20
              -top-20
              h-72
              w-72
              rounded-full
              bg-emerald-100/30
              blur-[100px]
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              -bottom-20
              -right-20
              absolute
              h-80
              w-80
              rounded-full
              bg-emerald-50/50
              blur-[100px]
            "
          />
        </>
      )}

      {/* ================================================
          CONTENT
      ================================================= */}

      <div
        className={cn(
          "relative z-10 flex w-full max-w-6xl flex-col overflow-hidden rounded-[1.5rem] border border-slate-200/60 bg-white shadow-sm lg:flex-row",
          page === "login" &&
            "lg:h-[min(720px,calc(100vh-3.5rem))] lg:min-h-[600px]",
        )}
      >
        <aside className="relative hidden min-h-[500px] w-full overflow-hidden bg-emerald-950 text-white lg:flex lg:w-[48%] lg:flex-col lg:justify-end">
          <img
            src={image.src}
            alt={image.alt}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] hover:scale-105 motion-reduce:transition-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/40 to-transparent" />
          <div className="relative p-10 xl:p-12">
            <div className="mb-4 flex items-center gap-2">
              <img
                src={heritiaLogo}
                alt=""
                className="h-6 w-6 rounded-md object-contain brightness-0 invert"
              />
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-200/80">
                HERITIA RDC
              </p>
            </div>
            <h2 className="max-w-lg text-3xl font-bold leading-tight tracking-tight xl:text-4xl">
              {scene.title}
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-emerald-50/80">
              {scene.subtitle}
            </p>
          </div>
        </aside>
        <div
          className={cn(
            "relative z-10 flex min-w-0 flex-1 flex-col bg-white",
            contentClassName,
          )}
        >
          {children}
        </div>
      </div>
    </main>
  );
}
