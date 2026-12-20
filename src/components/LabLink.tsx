import React from "react";
import { LABS_LIVE, isExternalLabUrl } from "../config/labs.config";
import { useLocale } from "../i18n/locale";

interface LabLinkProps {
  href: string;
  className?: string;
  style?: React.CSSProperties;
  /** Label shown while subdomain labs are not live yet. */
  soonLabel?: string;
  children: React.ReactNode;
}

export const LabLink: React.FC<LabLinkProps> = ({ href, className, style, soonLabel, children }) => {
  const locale = useLocale();
  const external = isExternalLabUrl(href);

  if (external && !LABS_LIVE) {
    return (
      <span className={`${className ?? ""} is-soon`.trim()} style={style} aria-disabled="true">
        {soonLabel ?? (locale === "en" ? "Coming soon" : "Kommt bald")}
      </span>
    );
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={className}
      style={style}
    >
      {children}
    </a>
  );
};
