import React, { useRef } from "react";

interface LumeDepthStageProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 2.5D / 3D CSS perspective depth wrapper (progressive enhancement).
 * Uses hardware-accelerated CSS3D transforms without pulling in the broken
 * lume@0.3.0-alpha.46 / classy-solid bundle mismatch.
 * Respects SSR and prefers-reduced-motion.
 */
export const LumeDepthStage: React.FC<LumeDepthStageProps> = ({
  children,
  className = "",
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${(px * 6).toFixed(2)}deg) rotateX(${(-py * 5).toFixed(2)}deg) translateZ(6px)`;
  };

  const handlePointerLeave = () => {
    const el = wrapRef.current;
    if (!el) return;
    el.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)";
  };

  return (
    <div
      ref={wrapRef}
      className={className}
      data-depth-stage="css3d"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
};
