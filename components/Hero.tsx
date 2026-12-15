"use client";

import { useRef, useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Video {
  webm: string;
  mp4: string;
  poster: string;
}

interface HeroProps {
  videos: Video[];
  title: string;
  tagline: string;
}

/**
 * Full-screen video hero section with auto-rotating cached videos
 *
 * Optimizations:
 * - Immediate LCP via preloaded WebP poster & non-blocking hero text
 * - WebM source prioritized over MP4 (~55% smaller payload)
 * - Videos stay mounted in DOM and crossfade via CSS opacity (no re-fetching on rotation)
 * - Secondary videos defer loading until after initial paint so they don't compete with LCP
 */
export function Hero({ videos, title, tagline }: HeroProps) {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loadSecondary, setLoadSecondary] = useState(false);
  const { t } = useLanguage();

  // Defer loading secondary videos until after initial load completes
  useEffect(() => {
    if (videos.length <= 1) return;

    const timer = setTimeout(() => {
      setLoadSecondary(true);
    }, 3500);

    return () => clearTimeout(timer);
  }, [videos.length]);

  // Auto-rotate videos every 6 seconds (isolated inside Hero so parent doesn't re-render)
  useEffect(() => {
    if (videos.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % videos.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [videos.length]);

  // Play active video, pause inactive videos to save CPU/battery
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === currentIndex) {
        if (video.readyState >= 2) {
          video.play().catch(() => {});
        } else {
          const handleCanPlay = () => {
            video.play().catch(() => {});
          };
          video.addEventListener("canplay", handleCanPlay, { once: true });
        }
      } else if (!video.paused) {
        video.pause();
      }
    });
  }, [currentIndex, loadSecondary]);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#0a0a0a]">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        {/* Static LCP poster background */}
        <img
          src={videos[0].poster}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Mounted videos crossfading via CSS opacity (zero re-downloads on rotation) */}
        {videos.map((video, index) => {
          const shouldMountSources = index === 0 || loadSecondary;
          const isActive = index === currentIndex;

          return (
            <video
              key={video.webm}
              ref={(el) => {
                videoRefs.current[index] = el;
              }}
              poster={video.poster}
              autoPlay={index === 0}
              muted
              loop
              playsInline
              preload={index === 0 ? "metadata" : "none"}
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                isActive ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              {shouldMountSources && (
                <>
                  <source src={video.webm} type="video/webm" />
                  <source src={video.mp4} type="video/mp4" />
                </>
              )}
            </video>
          );
        })}

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        {/* Subtle vignette effect */}
        <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.5)]" />
      </div>

      {/* Hero Content - immediately visible for fast LCP */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <h1 className="text-[12vw] md:text-[8vw] lg:text-[7vw] font-sans font-light tracking-tighter text-white leading-[0.9]">
          {t("hero.title") || title}
        </h1>

        <p className="mt-6 md:mt-8 text-lg md:text-xl lg:text-2xl text-white/80 font-light tracking-wide max-w-2xl mx-auto">
          {t("hero.tagline") || tagline}
        </p>
      </div>
    </section>
  );
}
