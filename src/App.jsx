import { Outlet } from "react-router";

import TopBar from "./components/layout/TopBar.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";

/**
 * Root layout — shared chrome around every route.
 * TopBar (promo strip) + Navbar stay on top, Footer closes the page,
 * and the active route renders inside <Outlet />.
 */
export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBar />
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
