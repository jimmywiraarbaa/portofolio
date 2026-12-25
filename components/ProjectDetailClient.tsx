'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { FadeIn } from '@/components/motion/FadeIn';
import { ScaleIn } from '@/components/motion/ScaleIn';
import { useLenis } from '@/hooks/useLenis';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  Project,
  PROJECTS,
  TECH_COLORS,
  techIconSrc,
} from '@/lib/projects';
import { PROJECT_DETAILS } from '@/lib/projectDetails';

interface ProjectDetailClientProps {
  project: Project;
}

export function ProjectDetailClient({ project }: ProjectDetailClientProps) {
  const { language, t } = useLanguage();
  useLenis({ duration: 1.2 });

  const detail = PROJECT_DETAILS[project.slug];
  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIndex > 0 ? PROJECTS[currentIndex - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : PROJECTS[0];

  const langKey = language === 'id' ? 'id' : 'en';

  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="pt-32 md:pt-40 pb-12 px-6 md:px-12">
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <Link
                href="/project"
                className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-300 mb-10"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M16 10H4M4 10L10 16M4 10L10 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {language === 'id' ? 'Semua Project' : 'All Projects'}
              </Link>
            </FadeIn>

            <FadeIn delay={0.1}>
              <span className="inline-block text-sm uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
                {t(project.category)}
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-sans leading-[1.05] tracking-tight text-[var(--foreground)] mb-6">
                {project.title}
              </h1>
              <p className="text-lg md:text-xl text-[var(--muted)] leading-relaxed max-w-3xl">
                {t(project.description)}
              </p>
            </FadeIn>

            {/* Action row */}
            <FadeIn delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[var(--foreground)] text-[var(--background)] text-sm uppercase tracking-[0.15em] hover:opacity-90 transition-opacity duration-300"
                  >
                    {language === 'id' ? 'Kunjungi Website' : 'Visit Website'}
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <path
                        d="M3 3H11V11M11 3L4 10"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                ) : (
                  project.urlLabel && (
                    <span className="inline-flex items-center text-sm text-[var(--muted)] px-5 py-2.5 border border-[var(--muted)]/30 rounded-full">
                      {project.urlLabel}
                    </span>
                  )
                )}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Preview Media */}
        <section className="px-6 md:px-12 pb-16 md:pb-24">
          <div className="max-w-5xl mx-auto">
            <ScaleIn>
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[var(--muted)]/10 rounded-lg border border-[var(--muted)]/15">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 1024px"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[var(--foreground)]/10 to-[var(--foreground)]/5 flex items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="text-[18vw] md:text-[10vw] text-[var(--muted)]/20 font-sans tracking-tighter"
                    >
                      {project.title.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
            </ScaleIn>
          </div>
        </section>

        {/* Concise Details */}
        {detail && (
          <section className="px-6 md:px-12 pb-24 md:pb-32">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
              {/* Metadata sidebar */}
              <div className="md:col-span-4 space-y-8">
                <FadeIn>
                  <div className="border-t border-[var(--muted)]/20 pt-4">
                    <h2 className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] mb-2">
                      {language === 'id' ? 'Peran' : 'Role'}
                    </h2>
                    <p className="text-base text-[var(--foreground)]">
                      {detail.role[langKey]}
                    </p>
                  </div>
                </FadeIn>

                <FadeIn delay={0.1}>
                  <div className="border-t border-[var(--muted)]/20 pt-4">
                    <h2 className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] mb-2">
                      {language === 'id' ? 'Status' : 'Status'}
                    </h2>
                    <p className="text-base text-[var(--foreground)]">
                      {detail.status[langKey]}
                    </p>
                  </div>
                </FadeIn>

                <FadeIn delay={0.15}>
                  <div className="border-t border-[var(--muted)]/20 pt-4">
                    <h2 className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] mb-4">
                      Tech Stack
                    </h2>
                    <div className="flex flex-wrap gap-3">
                      {project.tech.map((tech) => (
                        <div
                          key={tech}
                          className="inline-flex items-center gap-2 px-3 py-1.5 border border-[var(--muted)]/20 rounded-full text-sm text-[var(--foreground)]"
                        >
                          <span
                            className="w-4 h-4 relative flex items-center justify-center"
                            style={
                              {
                                '--tech-color': TECH_COLORS[tech.toLowerCase()],
                              } as React.CSSProperties
                            }
                          >
                            <Image
                              src={techIconSrc(tech)}
                              alt={tech}
                              fill
                              className="object-contain brightness-0 dark:invert opacity-80"
                            />
                          </span>
                          <span>{tech}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              </div>

              {/* Overview & Highlights */}
              <div className="md:col-span-8 space-y-12">
                <FadeIn>
                  <div>
                    <h2 className="text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
                      {language === 'id' ? 'Ringkasan' : 'Overview'}
                    </h2>
                    <p className="text-lg md:text-xl text-[var(--foreground)]/90 leading-relaxed">
                      {detail.overview[langKey]}
                    </p>
                  </div>
                </FadeIn>

                <FadeIn delay={0.1}>
                  <div>
                    <h2 className="text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-6">
                      {language === 'id' ? 'Poin Utama' : 'Key Highlights'}
                    </h2>
                    <ul className="space-y-4">
                      {detail.highlights[langKey].map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-4 text-base md:text-lg text-[var(--muted)] leading-relaxed border-b border-[var(--muted)]/10 pb-4"
                        >
                          <span className="text-xs font-medium text-[var(--accent)] pt-1.5 tabular-nums">
                            0{idx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeIn>
              </div>
            </div>
          </section>
        )}

        {/* Prev / Next Navigation */}
        <section className="px-6 md:px-12 pb-24 border-t border-[var(--muted)]/15 pt-12">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between gap-8">
            <Link
              href={`/project/${prevProject.slug}`}
              className="group flex flex-col items-start gap-1"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors">
                ← {language === 'id' ? 'Project Sebelumnya' : 'Previous Project'}
              </span>
              <span className="text-lg md:text-xl text-[var(--foreground)] group-hover:opacity-70 transition-opacity">
                {prevProject.title}
              </span>
            </Link>

            <Link
              href={`/project/${nextProject.slug}`}
              className="group flex flex-col sm:items-end gap-1"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors">
                {language === 'id' ? 'Project Berikutnya' : 'Next Project'} →
              </span>
              <span className="text-lg md:text-xl text-[var(--foreground)] group-hover:opacity-70 transition-opacity sm:text-right">
                {nextProject.title}
              </span>
            </Link>
          </div>
        </section>

        <Suspense fallback={null}>
          <Footer name="JIMMY" />
        </Suspense>
      </main>

      <WhatsAppButton />
    </>
  );
}
