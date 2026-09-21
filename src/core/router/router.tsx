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

import { createBrowserRouter, Outlet } from "react-router-dom";


import { Footer } from "@/shared/components/navigation/Footer";
import { Navbar } from "@/shared/components/navigation/Navbar";

import { Home } from "@/pages/Home";

import {
  WelcomePage,
  LoginPage,
  RegisterPage,
} from "@/features/authentication";
import { AuthJourney } from "@/features/authentication/pages/AuthJourney";

export const PublicLayout = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        <Home />
      </main>

      <Footer />
    </div>
  );
}

function AuthLayout() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
  },

  {
    path: "/login",
    element: <LoginPage />
  },

  {
    path: "/register",
    element: <RegisterPage />,
  },
  
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <WelcomePage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
      {
        path: "verify-email",
        element: <AuthJourney step="verify-email" />,
      },
      {
        path: "first-login",
        element: <AuthJourney step="first-login" />,
      },
      {
        path: "personalization",
        element: <AuthJourney step="personalization" />,
      },
      {
        path: "account-created",
        element: <AuthJourney step="account-created" />,
      },
    ],
  },
]);
