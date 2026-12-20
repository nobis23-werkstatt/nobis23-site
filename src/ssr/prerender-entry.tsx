import React from "react";
import { renderToString } from "react-dom/server";
import { HomePage } from "../pages/HomePage";
import { AboTilgerPage } from "../pages/AboTilgerPage";
import { OffensivTilgerPage } from "../pages/OffensivTilgerPage";
import { AiStudioPage } from "../pages/AiStudioPage";
import { renderSeoHeadHtml, type RouteKey } from "../seo/meta";
import { LocaleProvider, type Locale } from "../i18n/locale";

export const ROUTES_TO_PRERENDER: RouteKey[] = ["/", "/abo-tilger", "/offensiv-tilger", "/ai-studio"];

export function renderRoute(
  route: RouteKey,
  locale: Locale = "de"
): { appHtml: string; headHtml: string } {
  const headHtml = renderSeoHeadHtml(route, locale);
  let element: React.ReactElement;

  switch (route) {
    case "/abo-tilger":
      element = <AboTilgerPage />;
      break;
    case "/offensiv-tilger":
      element = <OffensivTilgerPage />;
      break;
    case "/ai-studio":
      element = <AiStudioPage />;
      break;
    case "/":
    default:
      element = <HomePage />;
      break;
  }

  return {
    appHtml: renderToString(<LocaleProvider locale={locale}>{element}</LocaleProvider>),
    headHtml,
  };
}
