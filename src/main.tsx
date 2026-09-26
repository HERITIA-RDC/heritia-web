// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";

// import App from "./App";

// import { AuthProvider } from "@/shared/auth";
// import { ToastProvider } from "@/shared/components/feedback";

// import "./index.css";

// ReactDOM.createRoot(
//   document.getElementById("root")!,
// ).render(
//   <React.StrictMode>
//     <ToastProvider>
//       <BrowserRouter>
//         <AuthProvider>
//           <App />
//         </AuthProvider>
//       </BrowserRouter>
//     </ToastProvider>
//   </React.StrictMode>,
// );

import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { router } from "../src/core/router/router";

import { AuthProvider } from "@/shared/auth";
import { ToastProvider } from "@/shared/components/feedback";
import { NavbarProvider } from "@/shared/components/navigation/Navbar/navbar.context";
import { JourneyProvider } from "@/features/user/contexts/JourneyContext";
import { GuardianProvider } from "@/features/guardian/context/GuardianContext";
import { ArticlesProvider } from "@/features/articles";
import { CommunitiesProvider } from "@/features/communities/context/CommunitiesContext";
import { ExpeditionsProvider } from "@/features/expeditions/context/ExpeditionsContext";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ToastProvider>
      <AuthProvider>
        <JourneyProvider>
          <ExpeditionsProvider>
            <CommunitiesProvider>
              <ArticlesProvider>
                <GuardianProvider>
                  <NavbarProvider>
                    <RouterProvider router={router} />
                  </NavbarProvider>
                </GuardianProvider>
              </ArticlesProvider>
            </CommunitiesProvider>
          </ExpeditionsProvider>
        </JourneyProvider>
      </AuthProvider>
    </ToastProvider>
  </React.StrictMode>,
);
