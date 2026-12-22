import React, { createContext, useContext, useEffect } from "react";

export type Locale = "de" | "en";

export function detectClientLocale(): Locale {
  if (typeof window !== "undefined") {
    const p = window.location.pathname || "/";
    if (p === "/en" || p.startsWith("/en/")) return "en";
  }
  if (typeof document !== "undefined") {
    const htmlLang = document.documentElement.getAttribute("lang") || "";
    if (/^en\b/i.test(htmlLang)) return "en";
  }
  return "de";
}

export const LocaleContext = createContext<Locale>("de");

export const LocaleProvider: React.FC<{ locale?: Locale; children: React.ReactNode }> = ({
  locale,
  children,
}) => {
  const resolved = locale ?? detectClientLocale();
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("lang", resolved);
    }
  }, [resolved]);
  return React.createElement(LocaleContext.Provider, { value: resolved }, children);
};

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/**
 * Prefixes internal site paths with `/en` when locale === "en".
 * Keeps `#hash` links untouched when already on that page, and handles `/#anchor` -> `/en/#anchor`.
 */
export function localizePath(path: string, locale: Locale): string {
  if (!path || locale === "de") return path;
  if (
    path.startsWith("#") ||
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("mailto:")
  ) {
    return path;
  }
  // App-specific Google Play privacy/terms pages are already bilingual single URLs
  if (/^\/(privacy|terms)-[a-z0-9-]+/i.test(path) || path === "/llms.txt" || path === "/llms-full.txt" || path === "/anomalien.xml") {
    return path;
  }
  if (path === "/") return "/en/";
  if (path === "/preise") return "/en/pricing";
  if (path === "/ueber") return "/en/about";
  // Es gibt keine englische /en/shop-Seite; EN-Besucher landen im Bücherkatalog.
  if (path === "/shop") return "/en/kitchen-buecher";
  if (path.startsWith("/#")) return `/en/${path.slice(1)}`;
  if (path === "/en" || path.startsWith("/en/")) return path;
  return `/en${path.startsWith("/") ? path : `/${path}`}`;
}

export function getLanguagePairPaths(routePath: string): { de: string; en: string } {
  const cleanDe =
    routePath === "/en" || routePath === "/en/"
      ? "/"
      : routePath.startsWith("/en/")
        ? routePath.slice(3) || "/"
        : routePath || "/";
  const cleanEn =
    cleanDe === "/"
      ? "/en/"
      : cleanDe === "/shop"
        ? "/en/kitchen-buecher"
        : `/en${cleanDe}`;
  return { de: cleanDe, en: cleanEn };
}
