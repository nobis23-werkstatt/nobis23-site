import React, { useEffect, useRef } from "react";

/**
 * Minimal inline Lottie vector pulse dot (zero network calls, 0 tracking).
 * Dynamically imports lottie-web inside useEffect so SSR prerender stays clean.
 */
const PULSE_LOTTIE_DATA = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 24,
  h: 24,
  nm: "n23-pulse",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "ring",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [85], e: [0] },
            { t: 58, s: [0] },
          ],
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [12, 12, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [45, 45, 100], e: [100, 100, 100] },
            { t: 58, s: [100, 100, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [20, 20] },
          nm: "ellipse",
        },
        {
          ty: "st",
          c: { a: 0, k: [0.725, 1, 0.173, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 2 },
          nm: "stroke",
        },
        {
          ty: "tr",
          p: { a: 0, k: [0, 0] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
          r: { a: 0, k: 0 },
          o: { a: 0, k: 100 },
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "core",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [12, 12, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [8, 8] },
          nm: "dot",
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.725, 1, 0.173, 1] },
          o: { a: 0, k: 100 },
          nm: "fill",
        },
        {
          ty: "tr",
          p: { a: 0, k: [0, 0] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
          r: { a: 0, k: 0 },
          o: { a: 0, k: 100 },
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
};

export const LottiePulseBadge: React.FC<{ size?: number }> = ({ size = 18 }) => {
  const containerRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let destroyed = false;
    let instance: { destroy: () => void } | null = null;

    import("lottie-web")
      .then((mod) => {
        if (destroyed || !containerRef.current) return;
        const lottie = mod.default ?? mod;
        instance = lottie.loadAnimation({
          container: containerRef.current,
          renderer: "svg",
          loop: true,
          autoplay: true,
          animationData: PULSE_LOTTIE_DATA,
        });
      })
      .catch(() => {
        // Fallback: static CSS dot remains visible
      });

    return () => {
      destroyed = true;
      instance?.destroy();
    };
  }, []);

  return (
    <span
      ref={containerRef}
      aria-hidden="true"
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: "999px",
        background: "radial-gradient(circle, rgba(185,255,44,0.45) 0%, transparent 70%)",
      }}
    />
  );
};
