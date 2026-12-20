import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "../styles/werkstatt.css";
import { HomePage } from "../pages/HomePage";
import { LocaleProvider } from "../i18n/locale";

const el = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <LocaleProvider>
      <HomePage />
    </LocaleProvider>
  </React.StrictMode>
);

if (el.hasChildNodes()) {
  hydrateRoot(el, app);
} else {
  createRoot(el).render(app);
}
