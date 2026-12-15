"use client";

import { useEffect, useRef } from "react";
import type Lenis from "@studio-freight/lenis";

const DEFAULT_EASING = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

interface UseLenisOptions {
  duration?: number;
  easing?: (t: number) => number;
}

/**
 * Custom hook to integrate Lenis smooth scrolling cleanly.
 *
 * Optimizations:
 * - Dynamically imports Lenis on first user interaction or browser idle (0ms TBT impact on initial load)
 * - Stable default easing ref so Lenis isn't destroyed/recreated on parent re-renders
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

    let cancelled = false;
    let initialized = false;
    let rafId: number | null = null;
    let cleanupLenis: (() => void) | null = null;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;

    const initLenis = async () => {
      if (initialized || cancelled) return;
      initialized = true;

      removeTriggerListeners();
      if (idleTimer) {
        clearTimeout(idleTimer);
        idleTimer = null;
      }

      const { default: LenisConstructor } = await import("@studio-freight/lenis");
      if (cancelled) return;

      const lenis = new LenisConstructor({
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

      cleanupLenis = () => {
        stopRaf();
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        document.removeEventListener("click", handleClick);
        lenis.destroy();
        lenisRef.current = null;
      };
    };

    const removeTriggerListeners = () => {
      window.removeEventListener("wheel", initLenis);
      window.removeEventListener("touchstart", initLenis);
      window.removeEventListener("keydown", initLenis);
    };

    window.addEventListener("wheel", initLenis, { passive: true, once: true });
    window.addEventListener("touchstart", initLenis, { passive: true, once: true });
    window.addEventListener("keydown", initLenis, { passive: true, once: true });

    // Also initialize after initial load settles so anchor clicks work even before scrolling
    idleTimer = setTimeout(initLenis, 2000);

    return () => {
      cancelled = true;
      removeTriggerListeners();
      if (idleTimer) clearTimeout(idleTimer);
      cleanupLenis?.();
    };
  }, [duration]);

  return lenisRef;
}
