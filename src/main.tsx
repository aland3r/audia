import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { DemandaPage } from "./pages/DemandaPage";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DemandaPage />
  </StrictMode>,
);
