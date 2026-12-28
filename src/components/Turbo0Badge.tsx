import React from "react";

export const TURBO0_URL = "https://turbo0.com/item/nobis23-werkstatt";

interface Turbo0BadgeProps {
  className?: string;
}

export const Turbo0Badge: React.FC<Turbo0BadgeProps> = ({ className }) => {
  return (
    <a
      href={TURBO0_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className ? `turbo0-badge ${className}` : "turbo0-badge"}
    >
      <img
        src="/img/turbo0-badge.svg"
        alt="Listed on Turbo0"
        width={482}
        height={161}
        decoding="async"
      />
    </a>
  );
};
