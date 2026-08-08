// import { RouterProvider } from "react-router-dom";
// import { router } from "./core/router/router";
// import Playground from "./playground/Playground";

// export default function App() {
//   return (
//     <>
//       {/* <RouterProvider router={router} /> */}
//       <Playground />
//     </>
//   );
// }

import { Footer } from "@/shared/components/navigation/Footer";
import { Navbar } from "@/shared/components/navigation/Navbar";

import { Home } from "@/pages/Home";

export default function App() {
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