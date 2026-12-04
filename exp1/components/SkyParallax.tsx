"use client";

import { useEffect, useRef } from "react";

export function SkyParallax() {
  const sunRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const onScroll = () => {
      if (!sunRef.current) return;
      const offset = Math.min(window.scrollY * 0.08, 48);
      sunRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="exp1-sky" aria-hidden="true">
      <div ref={sunRef} className="exp1-sun" />
      <div className="exp1-cloud-layer exp1-cloud-1" />
      <div className="exp1-cloud-layer exp1-cloud-2" />
      <div className="exp1-cloud-layer exp1-cloud-3" />
      <div className="exp1-haze" />
    </div>
  );
}
