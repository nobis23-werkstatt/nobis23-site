import React from "react";

export const STARTUP_FAME_URL = "https://startupfa.me/s/nobis23?utm_source=nobis23.com";

interface StartupFameBadgeProps {
  className?: string;
}

export const StartupFameBadge: React.FC<StartupFameBadgeProps> = ({ className }) => {
  return (
    <a
      href={STARTUP_FAME_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className ? `startup-fame-badge ${className}` : "startup-fame-badge"}
    >
      <img
        src="/img/startup-fame-badge.png"
        alt="NOBIS23 - Featured on Startup Fame"
        width={215}
        height={70}
        decoding="async"
      />
    </a>
  );
};
