import React from "react";
import { StartupFameBadge } from "./StartupFameBadge";
import { Turbo0Badge } from "./Turbo0Badge";

interface ListingBadgesProps {
  className?: string;
}

export const ListingBadges: React.FC<ListingBadgesProps> = ({ className }) => {
  return (
    <div className={className ? `listing-badges ${className}` : "listing-badges"}>
      <StartupFameBadge />
      <Turbo0Badge />
    </div>
  );
};
