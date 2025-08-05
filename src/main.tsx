import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { router } from "./lib/routing/router.tsx";

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />
);
