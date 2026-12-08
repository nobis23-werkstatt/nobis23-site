import React from "react";
import { LABS_LIVE, isExternalLabUrl } from "../config/labs.config";

interface LabLinkProps {
  href: string;
  className?: string;
  style?: React.CSSProperties;
  /** Text, solange die Labs noch nicht online sind. Standard: „Kommt bald“. */
  soonLabel?: string;
  children: React.ReactNode;
}

/**
 * Link zu einem Lab auf einer eigenen Subdomain.
 * Solange LABS_LIVE aus ist, wird statt eines Links ein nicht anklickbarer
 * „Kommt bald“-Knopf gezeigt. Interne Ziele (z. B. #architektur-log) bleiben normale Links.
 */
export const LabLink: React.FC<LabLinkProps> = ({ href, className, style, soonLabel, children }) => {
  const external = isExternalLabUrl(href);

  if (external && !LABS_LIVE) {
    return (
      <span className={`${className ?? ""} is-soon`.trim()} style={style} aria-disabled="true">
        {soonLabel ?? "Kommt bald"}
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
