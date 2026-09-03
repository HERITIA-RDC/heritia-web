// // import { RouterProvider } from "react-router-dom";
// // import { router } from "./core/router/router";
// // import Playground from "./playground/Playground";

// // export default function App() {
// //   return (
// //     <>
// //       {/* <RouterProvider router={router} /> */}
// //       <Playground />
// //     </>
// //   );
// // }
// import { Routes, Route } from "react-router-dom";

// import { Footer } from "@/shared/components/navigation/Footer";
// import { Navbar } from "@/shared/components/navigation/Navbar";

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

// function PublicLayout() {
//   return (
//     <div className="min-h-screen bg-white">
//       <Navbar />

//       <main>
//         <Home />
//       </main>

//       <Footer />
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <Routes>
//       {/* =====================================================
//           PUBLIC
//       ===================================================== */}

//       <Route path="/" element={<PublicLayout />} />

//       {/* =====================================================
//           AUTHENTICATION
//       ===================================================== */}

//       <Route
//         path="/auth"
//         element={<WelcomePage />}
//       />

//       <Route
//         path="/auth/login"
//         element={<LoginPage />}
//       />

//       <Route
//         path="/auth/register"
//         element={<RegisterPage />}
//       />

//       <Route
//         path="/auth/verify-email"
//         element={<VerifyEmailPage />}
//       />

//       <Route
//         path="/auth/first-login"
//         element={<FirstLoginPage />}
//       />

//       <Route
//         path="/auth/personalization"
//         element={<PersonalizationPage />}
//       />

//       <Route
//         path="/auth/account-created"
//         element={<AccountCreatedPage />}
//       />
//     </Routes>
//   );
// }