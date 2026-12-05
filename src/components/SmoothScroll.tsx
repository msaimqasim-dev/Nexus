"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

/** Desktop wheel smoothing only; touch devices keep their native momentum. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!query.matches) return;

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      anchors: { offset: 0 },
      stopInertiaOnNavigate: true,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    const onMenu = (event: Event) => {
      const open = (event as CustomEvent<boolean>).detail;
      if (open) lenis.stop();
      else lenis.start();
    };
    window.addEventListener("nexus:menu", onMenu);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("nexus:menu", onMenu);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
