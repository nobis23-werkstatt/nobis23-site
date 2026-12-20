import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "../styles/werkstatt.css";
import { AiStudioPage } from "../pages/AiStudioPage";
import { LocaleProvider } from "../i18n/locale";

const el = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <LocaleProvider>
      <AiStudioPage />
    </LocaleProvider>
  </React.StrictMode>
);

if (el.hasChildNodes()) {
  hydrateRoot(el, app);
} else {
  createRoot(el).render(app);
}
