/* eslint-disable react-refresh/only-export-components */
// import { createBrowserRouter } from "react-router-dom";

// import { Home } from "@/pages/Home";

// import {
//   WelcomePage,
//   LoginPage,
//   RegisterPage,
//   VerifyEmailPage,
//   FirstLoginPage,
//   PersonalizationPage,
//   AccountCreatedPage,
// } from "@/features/authentication";

// export const router = createBrowserRouter([
//   // =========================================================
//   // HOME
//   // =========================================================

//   {
//     path: "/",
//     element: <Home />,
//   },

//   // =========================================================
//   // AUTHENTICATION
//   // =========================================================

//   {
//     path: "/auth",
//     element: <WelcomePage />,
//   },

//   {
//     path: "/auth/login",
//     element: <LoginPage />,
//   },

//   {
//     path: "/auth/register",
//     element: <RegisterPage />,
//   },

//   {
//     path: "/auth/verify-email",
//     element: <VerifyEmailPage />,
//   },

//   {
//     path: "/auth/first-login",
//     element: <FirstLoginPage />,
//   },

//   {
//     path: "/auth/personalization",
//     element: <PersonalizationPage />,
//   },

//   {
//     path: "/auth/account-created",
//     element: <AccountCreatedPage />,
//   },
// ]);

//////////////////////////////////////////////////////////////

// import { createBrowserRouter } from "react-router-dom";

// export const router = createBrowserRouter([]);

/////////////////////////////////////////////////////////////////

import { lazy, Suspense, useLayoutEffect, useRef, type ReactNode } from "react";
import {
  createBrowserRouter,
  Navigate,
  Outlet,
  useLocation,
  useParams,
} from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { useAuth } from "@/shared/auth";
import { RoutePending } from "./RoutePending";
import { UserErrorPage } from "@/features/user/components/UserErrorPage";

import { Footer } from "@/shared/components/navigation/Footer";
import { Navbar } from "@/shared/components/navigation/Navbar";
import { Breadcrumbs } from "@/shared/components/navigation/Breadcrumbs";

const GuardianPage = lazy(() =>
  import("@/pages/Guardian/GuardianPage").then((module) => ({
    default: module.GuardianPage,
  })),
);

const Home = lazy(() =>
  import("@/pages/Home").then((module) => ({ default: module.Home })),
);
const NotFoundPage = lazy(() =>
  import("@/pages/NotFound/NotFoundPage").then((module) => ({
    default: module.NotFoundPage,
  })),
);
const UnavailablePage = lazy(() =>
  import("@/pages/Unavailable/UnavailablePage").then((module) => ({
    default: module.UnavailablePage,
  })),
);
const WelcomePage = lazy(() =>
  import("@/features/authentication/pages/Welcome/WelcomePage").then(
    (module) => ({ default: module.WelcomePage }),
  ),
);
const LoginPage = lazy(() =>
  import("@/features/authentication/pages/Login/LoginPage").then((module) => ({
    default: module.LoginPage,
  })),
);
const RegisterPage = lazy(() =>
  import("@/features/authentication/pages/Register/RegisterPage").then(
    (module) => ({ default: module.RegisterPage }),
  ),
);
const AuthJourney = lazy(() =>
  import("@/features/authentication/pages/AuthJourney").then((module) => ({
    default: module.AuthJourney,
  })),
);

const UserLayout = lazy(() =>
  import("@/features/user/components/UserLayout").then((module) => ({
    default: module.UserLayout,
  })),
);
const ProfilePage = lazy(() =>
  import("@/features/user/pages/ProfilePage").then((module) => ({
    default: module.ProfilePage,
  })),
);
const PassportPage = lazy(() =>
  import("@/features/user/pages/PassportPage").then((module) => ({
    default: module.PassportPage,
  })),
);
const BadgesPage = lazy(() =>
  import("@/features/user/pages/BadgesPage").then((module) => ({
    default: module.BadgesPage,
  })),
);
const ExpeditionsPage = lazy(() =>
  import("@/features/user/pages/ExpeditionsPage").then((module) => ({
    default: module.ExpeditionsPage,
  })),
);
const SettingsPage = lazy(() =>
  import("@/features/user/pages/SettingsPage").then((module) => ({
    default: module.SettingsPage,
  })),
);
const HelpPage = lazy(() =>
  import("@/features/user/pages/HelpPage").then((module) => ({
    default: module.HelpPage,
  })),
);
const ExplorerPage = lazy(() =>
  import("@/pages/Explorer/ExplorerPage").then((module) => ({
    default: module.ExplorerPage,
  })),
);
const ChronologyPage = lazy(() =>
  import("@/features/chronology/pages/ChronologyDashboard").then((module) => ({
    default: module.ChronologyDashboard,
  })),
);
const MuseumPage = lazy(() =>
  import("@/pages/Museum").then((module) => ({ default: module.MuseumPage })),
);
const ArticlesPage = lazy(() =>
  import("@/pages/Articles").then((module) => ({
    default: module.ArticlesPage,
  })),
);
const ArticlePage = lazy(() =>
  import("@/pages/Articles").then((module) => ({
    default: module.ArticlePage,
  })),
);
const PublicExpeditionsPage = lazy(() =>
  import("@/features/expeditions/pages/ExpeditionsPublicPage").then(
    (module) => ({
      default: module.ExpeditionsPublicPage,
    }),
  ),
);
const PublicCommunitiesPage = lazy(() =>
  import("@/features/communities/pages/CommunitiesPublicPage").then(
    (module) => ({
      default: module.CommunitiesPublicPage,
    }),
  ),
);

function MuseumAlias() {
  const { sectionId } = useParams();
  return <Navigate to={sectionId ? `/musee/${sectionId}` : "/musee"} replace />;
}

function ProtectedUserSpace() {
  const { isAuthenticated, isLoading, step } = useAuth();
  const location = useLocation();
  if (isLoading) return <RoutePending dashboard />;
  if (!isAuthenticated)
    return (
      <Navigate to="/auth/login" state={{ from: location.pathname }} replace />
    );
  if (step && step !== "done") return <Navigate to={`/auth/${step}`} replace />;
  return (
    <Suspense fallback={<RoutePending />}>
      <UserLayout />
    </Suspense>
  );
}

function UserPage({
  children,
  dashboard = false,
}: {
  children: ReactNode;
  dashboard?: boolean;
}) {
  return (
    <Suspense fallback={<RoutePending dashboard={dashboard} />}>
      {children}
    </Suspense>
  );
}

function PageEntrance({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const location = useLocation();
  // Les changements de sujet conservent le même environnement Explorer.
  const entranceKey = location.pathname.startsWith("/explorer")
    ? "/explorer"
    : location.pathname.startsWith("/chronologie")
      ? "/chronologie"
      : location.pathname.startsWith("/musee")
        ? "/musee"
        : location.pathname.startsWith("/articles")
          ? "/articles"
          : location.pathname.startsWith("/expeditions")
            ? "/expeditions"
            : location.pathname.startsWith("/communautes")
              ? "/communautes"
              : location.pathname;
  return (
    <motion.div
      key={entranceKey}
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
    >
      {children}
    </motion.div>
  );
}

function ScrollToTopOnSectionChange() {
  const { pathname, hash } = useLocation();
  const section = pathname.split("/")[1] || "home";
  const previous = useRef(section);
  useLayoutEffect(() => {
    if (previous.current !== section && !hash) window.scrollTo(0, 0);
    previous.current = section;
  }, [section, hash]);
  return null;
}

export const PublicLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <Breadcrumbs />
      <ScrollToTopOnSectionChange />

      <main className="flex-1">
        <PageEntrance>
          <Outlet />
        </PageEntrance>
      </main>

      <Footer />
    </div>
  );
};

// Les destinations annoncées dans la navigation restent identifiables,
// même lorsque leurs modules ne sont pas encore développés.
const plannedPublicSections = [
  { paths: ["search"], context: "Recherche" },
  { paths: ["notifications"], context: "Notifications" },
  {
    paths: ["reseaux-sociaux", "reseaux-sociaux/*"],
    context: "Réseaux sociaux",
  },
  {
    paths: [
      "a-propos",
      "mission",
      "faq",
      "documentation",
      "conditions",
      "confidentialite",
    ],
    context: "Ressources",
  },
];

function AuthLayout() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        <PageEntrance>
          <Outlet />
        </PageEntrance>
      </main>
    </div>
  );
}

function LazyPage({ children }: { children: ReactNode }) {
  return <Suspense fallback={<RoutePending />}>{children}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: (
          <LazyPage>
            <Home />
          </LazyPage>
        ),
      },
      {
        path: "explorer",
        element: (
          <Suspense fallback={<RoutePending />}>
            <ExplorerPage />
          </Suspense>
        ),
      },
      {
        path: "explorer/:topicSlug",
        element: (
          <Suspense fallback={<RoutePending />}>
            <ExplorerPage />
          </Suspense>
        ),
      },
      {
        path: "chronologie",
        element: (
          <Suspense fallback={<RoutePending />}>
            <ChronologyPage />
          </Suspense>
        ),
      },
      {
        path: "chronologie/:periodSlug",
        element: (
          <Suspense fallback={<RoutePending />}>
            <ChronologyPage />
          </Suspense>
        ),
      },
      { path: "chronology", element: <Navigate to="/chronologie" replace /> },
      {
        path: "chronology/:periodSlug",
        element: (
          <Suspense fallback={<RoutePending />}>
            <ChronologyPage />
          </Suspense>
        ),
      },
      {
        path: "musee",
        element: (
          <Suspense fallback={<RoutePending label="Ouverture du Musée…" />}>
            <MuseumPage />
          </Suspense>
        ),
      },
      {
        path: "musee/:sectionId",
        element: (
          <Suspense fallback={<RoutePending label="Ouverture du Musée…" />}>
            <MuseumPage />
          </Suspense>
        ),
      },
      {
        path: "musee/:sectionId/:recordId",
        element: (
          <Suspense fallback={<RoutePending label="Chargement de la fiche…" />}>
            <MuseumPage />
          </Suspense>
        ),
      },
      {
        path: "guardian",
        element: (
          <Suspense fallback={<RoutePending />}>
            <GuardianPage />
          </Suspense>
        ),
      },
      {
        path: "articles",
        element: (
          <Suspense fallback={<RoutePending label="Chargement" />}>
            <ArticlesPage />
          </Suspense>
        ),
      },
      {
        path: "articles/lire/:articleSlug",
        element: (
          <Suspense fallback={<RoutePending label="Chargement" />}>
            <ArticlePage />
          </Suspense>
        ),
      },
      {
        path: "articles/:sectionSlug",
        element: (
          <Suspense fallback={<RoutePending label="Chargement" />}>
            <ArticlesPage />
          </Suspense>
        ),
      },
      {
        path: "expeditions",
        element: (
          <LazyPage>
            <PublicExpeditionsPage />
          </LazyPage>
        ),
      },
      {
        path: "expeditions/parcours/:expeditionSlug",
        element: (
          <LazyPage>
            <PublicExpeditionsPage />
          </LazyPage>
        ),
      },
      {
        path: "expeditions/:sectionSlug",
        element: (
          <LazyPage>
            <PublicExpeditionsPage />
          </LazyPage>
        ),
      },
      {
        path: "communautes",
        element: (
          <LazyPage>
            <PublicCommunitiesPage />
          </LazyPage>
        ),
      },
      {
        path: "communautes/discussions/:discussionId",
        element: (
          <LazyPage>
            <PublicCommunitiesPage />
          </LazyPage>
        ),
      },
      {
        path: "communautes/:sectionSlug",
        element: (
          <LazyPage>
            <PublicCommunitiesPage />
          </LazyPage>
        ),
      },
      { path: "communities", element: <Navigate to="/communautes" replace /> },
      {
        path: "communities/*",
        element: <Navigate to="/communautes" replace />,
      },
      { path: "museum", element: <MuseumAlias /> },
      { path: "museum/:sectionId", element: <MuseumAlias /> },
      {
        path: "passeport",
        element: <Navigate to="/profile/passport" replace />,
      },
      ...plannedPublicSections.flatMap((section) =>
        section.paths.map((path) => ({
          path,
          element: (
            <LazyPage>
              <UnavailablePage
                type="under-development"
                context={section.context}
                primaryAction={
                  section.context === "Ressources"
                    ? { label: "Retour à l’accueil", to: "/" }
                    : undefined
                }
                secondaryAction={
                  section.context === "Ressources"
                    ? { label: "Explorer HERITIA", to: "/explorer" }
                    : undefined
                }
              />
            </LazyPage>
          ),
        })),
      ),
      // Le fallback ne représente que les URLs absentes du routeur.
      {
        path: "*",
        element: (
          <LazyPage>
            <NotFoundPage />
          </LazyPage>
        ),
      },
    ],
  },

  {
    path: "/login",
    element: (
      <LazyPage>
        <LoginPage />
      </LazyPage>
    ),
  },

  {
    path: "/register",
    element: (
      <LazyPage>
        <RegisterPage />
      </LazyPage>
    ),
  },

  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: (
          <LazyPage>
            <WelcomePage />
          </LazyPage>
        ),
      },
      {
        path: "login",
        element: (
          <LazyPage>
            <LoginPage />
          </LazyPage>
        ),
      },
      {
        path: "register",
        element: (
          <LazyPage>
            <RegisterPage />
          </LazyPage>
        ),
      },
      {
        path: "verify-email",
        element: (
          <LazyPage>
            <AuthJourney step="verify-email" />
          </LazyPage>
        ),
      },
      {
        path: "first-login",
        element: (
          <LazyPage>
            <AuthJourney step="first-login" />
          </LazyPage>
        ),
      },
      {
        path: "personalization",
        element: (
          <LazyPage>
            <AuthJourney step="personalization" />
          </LazyPage>
        ),
      },
      {
        path: "account-created",
        element: (
          <LazyPage>
            <AuthJourney step="account-created" />
          </LazyPage>
        ),
      },
    ],
  },
  {
    element: <ProtectedUserSpace />,
    errorElement: <UserErrorPage />,
    children: [
      {
        path: "/profile",
        element: (
          <UserPage dashboard>
            <ProfilePage />
          </UserPage>
        ),
      },
      {
        path: "/profile/passport",
        element: (
          <UserPage>
            <PassportPage />
          </UserPage>
        ),
      },
      {
        path: "/profile/badges",
        element: (
          <UserPage>
            <BadgesPage />
          </UserPage>
        ),
      },
      {
        path: "/profile/expeditions",
        element: (
          <UserPage>
            <ExpeditionsPage />
          </UserPage>
        ),
      },
      {
        path: "/profile/settings",
        element: (
          <UserPage>
            <SettingsPage />
          </UserPage>
        ),
      },
      {
        path: "/help",
        element: (
          <UserPage>
            <HelpPage />
          </UserPage>
        ),
      },
    ],
  },
]);
