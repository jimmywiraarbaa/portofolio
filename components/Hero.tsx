"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Video {
  webm: string;
  mp4: string;
}

interface HeroProps {
  videos: Video[];
  title: string;
  tagline: string;
}

/**
 * Full-screen video-only hero section with reliable loading & caching
 *
 * Features:
 * - Video-only background (no poster images)
 * - WebM source prioritized over MP4 with automatic MP4 fallback on error
 * - Videos stay mounted in DOM and crossfade via CSS opacity (no re-fetching on rotation)
 * - Guarantees active video is buffered before crossfading so it never fades to black
 * - Resumes playback automatically when returning to the browser tab
 */
export function Hero({ videos, title, tagline }: HeroProps) {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const fallbackUsedRef = useRef<Set<number>>(new Set());
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useLanguage();

  const ensureVideoPlays = useCallback(
    (index: number, onReady?: () => void) => {
      const video = videoRefs.current[index];
      if (!video) return;

      // React quirk: set muted/playsInline imperatively for reliable autoplay
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;

      const tryPlay = () => {
        onReady?.();
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Autoplay blocked by browser policy - ignore silently
          });
        }
      };

      if (video.readyState >= 2) {
        tryPlay();
        return;
      }

      const handleReady = () => {
        tryPlay();
      };

      video.addEventListener("canplay", handleReady, { once: true });
      video.addEventListener("loadeddata", handleReady, { once: true });

      if (video.networkState === HTMLMediaElement.NETWORK_EMPTY || video.readyState === 0) {
        video.preload = "auto";
        video.load();
      }
    },
    []
  );

  // Fallback to MP4 directly if WebM fails to load/decode
  const handleVideoError = useCallback(
    (index: number) => {
      const video = videoRefs.current[index];
      const item = videos[index];
      if (!video || !item || fallbackUsedRef.current.has(index)) return;

      fallbackUsedRef.current.add(index);
      video.src = item.mp4;
      video.preload = "auto";
      video.load();
      if (index === currentIndex) {
        ensureVideoPlays(index);
      }
    },
    [videos, currentIndex, ensureVideoPlays]
  );

  // Start primary video immediately and warm up secondary videos after initial paint
  useEffect(() => {
    ensureVideoPlays(0);

    if (videos.length <= 1) return;

    const preloadTimer = setTimeout(() => {
      for (let i = 1; i < videos.length; i++) {
        const video = videoRefs.current[i];
        if (video && video.readyState < 2) {
          video.preload = "auto";
          video.load();
        }
      }
    }, 2500);

    return () => clearTimeout(preloadTimer);
  }, [videos.length, ensureVideoPlays]);

  // Auto-rotate videos every 6 seconds, waiting until next video is ready before crossfading
  useEffect(() => {
    if (videos.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % videos.length;
        const nextVideo = videoRefs.current[next];

        if (nextVideo && nextVideo.readyState >= 2) {
          return next;
        }

        // If next video isn't buffered yet, trigger load and switch once ready
        ensureVideoPlays(next, () => {
          setCurrentIndex(next);
        });
        return prev;
      });
    }, 6000);

    return () => clearInterval(interval);
  }, [videos.length, ensureVideoPlays]);

  // Play active video and pause inactive ones
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === currentIndex) {
        ensureVideoPlays(index);
      } else if (!video.paused) {
        video.pause();
      }
    });
  }, [currentIndex, ensureVideoPlays]);

  // Resume active video when user returns to tab
  useEffect(() => {
    const handleVisibility = () => {
      if (!document.hidden) {
        ensureVideoPlays(currentIndex);
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [currentIndex, ensureVideoPlays]);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#0a0a0a]">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        {videos.map((video, index) => {
          const isActive = index === currentIndex;

          return (
            <video
              key={video.webm}
              ref={(el) => {
                videoRefs.current[index] = el;
              }}
              autoPlay={index === 0}
              muted
              loop
              playsInline
              preload={index === 0 ? "auto" : "metadata"}
              aria-hidden="true"
              onError={() => handleVideoError(index)}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                isActive ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <source src={video.webm} type="video/webm" />
              <source src={video.mp4} type="video/mp4" />
            </video>
          );
        })}

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        {/* Subtle vignette effect */}
        <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.5)]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <h1 className="text-[12vw] md:text-[8vw] lg:text-[7vw] font-material-symbols font-light tracking-tighter text-white leading-[0.9]">
          {t("hero.title") || title}
        </h1>

        <p className="mt-6 md:mt-8 text-lg md:text-xl lg:text-2xl text-white/80 font-light tracking-wide max-w-2xl mx-auto">
          {t("hero.tagline") || tagline}
        </p>
      </div>
    </section>
  );
}
