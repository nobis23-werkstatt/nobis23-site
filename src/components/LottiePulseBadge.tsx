import React from "react";

/**
 * Pure-CSS vector pulse dot (0 KB JS, zero network calls, 0 tracking).
 * Uses GPU-composited transform + opacity keyframes and respects prefers-reduced-motion.
 */
export const LottiePulseBadge: React.FC<{ size?: number }> = ({ size = 18 }) => {
  return (
    <span
      className="n23-pulse-badge"
      aria-hidden="true"
      style={{ width: size, height: size }}
    >
      <span className="n23-pulse-ring" />
      <span className="n23-pulse-core" />
    </span>
  );
};
