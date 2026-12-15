"use client";

import { useState } from "react";
import { FadeIn } from "./motion/FadeIn";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

interface Tab {
  id: string;
  label: string;
  shortDescription?: string;
  description?: string;
  institution?: string;
  year?: string;
  gpa?: string;
  details?: string[];
  sliderItems?: { title: string; issuer: string; year: string }[];
  image: string;
  message?: string;
}

interface AboutProps {
  heading: string;
  tabs: Tab[];
}

export function About({ tabs }: AboutProps) {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const { t } = useLanguage();

  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  return (
    <section id="education" className="py-32 md:py-48 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Centered Title with Section Line */}
        <FadeIn>
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-[8vw] md:text-[5vw] lg:text-[4vw] font-sans leading-[1.1] tracking-tight text-[var(--foreground)] mb-4">
              {t('education.heading')}
            </h2>
            <p className="text-sm md:text-base text-[var(--muted)] italic mb-8">
              &quot;alam takambang manjadi guru&quot;
            </p>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-[var(--foreground)]/20 to-transparent" />
          </div>
        </FadeIn>

        {/* Tabs */}
        <FadeIn delay={0.2}>
          <div
            role="tablist"
            aria-label={t('education.heading')}
            className="flex flex-wrap justify-center md:justify-start gap-6 md:gap-24 lg:gap-40 mb-6 md:mb-8"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-2 text-lg md:text-3xl lg:text-4xl font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? "text-[var(--foreground)]"
                    : "text-[var(--muted)] hover:text-[var(--foreground)] opacity-50 hover:opacity-100"
                }`}
              >
                {t(tab.label)}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Tab Content */}
        {currentTab.message ? (
          <div
            key={activeTab}
            className="flex flex-col items-center justify-center space-y-8 py-12"
          >
            {/* Image */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden bg-[var(--muted)]/10 shadow-2xl">
              {currentTab.image.startsWith('http') ? (
                <img
                  src={currentTab.image}
                  alt={t(currentTab.label)}
                  width="320"
                  height="320"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain p-8"
                />
              ) : (
                <Image
                  src={currentTab.image}
                  alt={t(currentTab.label)}
                  fill
                  className="object-contain p-8 invert"
                  sizes="(max-width: 768px) 256px, 320px"
                />
              )}
            </div>

            {/* Message */}
            <p className="text-2xl md:text-4xl text-[var(--foreground)] text-center font-medium">
              {currentTab.message}
            </p>
          </div>
        ) : (
          <div
            key={activeTab}
            className="grid md:grid-cols-2 gap-12 md:gap-16 items-start"
          >
            {/* Left: Image Card */}
            <div className="order-2 md:order-1">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--muted)]/10 shadow-2xl">
                <Image
                  src={currentTab.image}
                  alt={t(currentTab.label)}
                  fill
                  className="object-cover -rotate-90 scale-125"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
            </div>

            {/* Right: Content */}
            <div className="order-1 md:order-2 space-y-6">
              {/* Short Description */}
              {currentTab.shortDescription && (
                <p className="text-lg md:text-xl text-[var(--muted)] leading-relaxed">
                  {currentTab.shortDescription}
                </p>
              )}

              {/* Main Info Card */}
              <div className="bg-[var(--muted)]/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-[var(--muted)]/10">
                <h3 className="text-2xl md:text-3xl font-sans text-[var(--foreground)] mb-3">
                  {currentTab.description ? t(currentTab.description) : ''}
                </h3>
                {currentTab.institution && (
                  <p className="text-[var(--accent)] font-medium mb-1">
                    {t(currentTab.institution)}
                  </p>
                )}
                {currentTab.year && (
                  <p className="text-[var(--muted)] text-sm mb-4">
                    {t(currentTab.year)}
                  </p>
                )}
                {currentTab.gpa && (
                  <p className="text-[var(--foreground)] font-semibold text-sm mb-6">
                    {t(currentTab.gpa)}
                  </p>
                )}

                {/* Details List */}
                <ul className="space-y-3">
                  {currentTab.details?.map((detail, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-[var(--foreground)] mt-2 flex-shrink-0" />
                      <span className="text-[var(--muted)] text-base leading-relaxed">
                        {t(detail)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
