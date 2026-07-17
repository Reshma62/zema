import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";

import App from "./App.jsx";
import Home from "./pages/Home.jsx";
import "./index.css";

/**
 * Application router (React Router v7 — data router API).
 * `App` is the shared layout (top bar, navbar, footer);
 * child routes render inside its <Outlet />.
 */
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      // Extra pages (Shop, Our Story…) can be added here later.
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
