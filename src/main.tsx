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

import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root")!,
).render(
  <React.StrictMode>
    <ToastProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ToastProvider>
  </React.StrictMode>,
);