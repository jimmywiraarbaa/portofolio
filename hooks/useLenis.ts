"use client";

import { useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";

const DEFAULT_EASING = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

interface UseLenisOptions {
  duration?: number;
  easing?: (t: number) => number;
}

/**
 * Custom hook to integrate Lenis smooth scrolling cleanly without re-initializing on re-renders.
 *
 * Fixes:
 * - Stable default easing function reference so Lenis isn't destroyed/recreated on every parent re-render
 * - Uses Lenis v1 API (smoothWheel: true, native touch scrolling)
 * - Pauses RAF loop when tab is hidden
 * - Smooth anchor scrolling for same-page hash links
 */
export function useLenis({
  duration = 1.2,
  easing = DEFAULT_EASING,
}: UseLenisOptions = {}) {
  const lenisRef = useRef<Lenis | null>(null);
  const easingRef = useRef(easing);
  easingRef.current = easing;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration,
      easing: (t: number) => easingRef.current(t),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      infinite: false,
    });

    lenisRef.current = lenis;

    // Handle same-page anchor link clicks for smooth scrolling
    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");
      if (
        anchor &&
        anchor.hash &&
        anchor.origin === window.location.origin &&
        anchor.pathname === window.location.pathname
      ) {
        const id = anchor.hash.slice(1);
        const element = document.getElementById(id);
        if (element) {
          e.preventDefault();
          lenis.scrollTo(element, { offset: 0, duration });
        }
      }
    };

    document.addEventListener("click", handleClick);

    let rafId: number | null = null;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    const startRaf = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(raf);
      }
    };

    const stopRaf = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopRaf();
      } else {
        startRaf();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    startRaf();

    return () => {
      stopRaf();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("click", handleClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [duration]);

  return lenisRef;
}
