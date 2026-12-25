'use client';

import Link from 'next/link';
import { FadeIn } from './motion/FadeIn';
import { ScaleIn } from './motion/ScaleIn';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';

import { Project, TECH_COLORS, techIconSrc } from '@/lib/projects';

interface WorksProps {
  works: Project[];
}

export function Works({ works }: WorksProps) {
  const { t } = useLanguage();

  return (
    <section id="project" className="py-32 md:py-48">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section heading */}
        <FadeIn>
          <h2 className="text-[8vw] md:text-[5vw] lg:text-[4vw] font-sans leading-[1.1] tracking-tight text-[var(--foreground)] mb-16 md:mb-24">
            {t('works.heading')}
          </h2>
        </FadeIn>

        {/* Works grid */}
        <div className="space-y-16 md:space-y-32">
          {works.map((work, index) => (
            <WorkItem key={work.id} work={work} index={index} />
          ))}
        </div>

        {/* See all project button */}
        <FadeIn delay={0.3}>
          <div className="mt-16 md:mt-24 text-center">
            <Link
              href="/project"
              className="group inline-flex items-center gap-3 px-8 py-4 border border-[var(--foreground)] text-[var(--foreground)] text-sm uppercase tracking-[0.15em] hover:bg-[var(--foreground)] hover:text-[var(--background)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              {t('works.seeAll')}
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path
                  d="M4 10H16M16 10L10 4M16 10L10 16"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function WorkItem({ work, index }: { work: Project; index: number }) {
  const isEven = index % 2 === 0;
  const { language, t } = useLanguage();

  return (
    <ScaleIn delay={index * 0.1}>
      <div
        className={`group relative ${
          isEven ? '' : 'md:flex md:flex-row-reverse'
        } flex flex-col md:flex-row gap-8 md:gap-16 items-center`}
      >
        {/* Image */}
        <Link
          href={`/project/${work.slug}`}
          className="relative w-full md:w-2/3 aspect-[4/3] overflow-hidden bg-[var(--muted)]/10 block"
        >
          <div className="relative w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
            {work.image ? (
              <Image
                src={work.image}
                alt={work.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 66vw"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[var(--foreground)]/10 to-[var(--foreground)]/5 flex items-center justify-center">
                <span aria-hidden="true" className="text-[12vw] md:text-[6vw] text-[var(--muted)]/20 font-sans tracking-tighter">
                  {work.title.charAt(0)}
                </span>
              </div>
            )}
          </div>

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-[var(--foreground)]/0 group-hover:bg-[var(--foreground)]/5 transition-colors duration-500" />
        </Link>

        {/* Content */}
        <div
          className={`w-full md:w-1/3 ${
            isEven ? 'md:text-left' : 'md:text-right'
          }`}
        >
          <span className="inline-block text-sm uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
            {t(work.category)}
          </span>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-sans text-[var(--foreground)] mb-4">
            <Link
              href={`/project/${work.slug}`}
              className="hover:opacity-75 transition-opacity duration-300"
            >
              {work.title}
            </Link>
          </h3>
          <p className="text-[var(--muted)] text-lg mb-6">{t(work.description)}</p>
          {/* Tech logos */}
          <div className={`flex gap-4 ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
            {work.tech.map((tech) => (
              <div
                key={tech}
                className="w-8 h-8 relative flex items-center justify-center group/tech"
                style={{ '--tech-color': TECH_COLORS[tech.toLowerCase()] } as React.CSSProperties}
              >
                <div
                  className="absolute inset-0 rounded-full opacity-0 group-hover/tech:opacity-100 transition-[transform,opacity] duration-300 scale-90 group-hover/tech:scale-100"
                  style={{ backgroundColor: 'var(--tech-color)' }}
                />
                <Image
                  src={techIconSrc(tech)}
                  alt={tech}
                  fill
                  className="object-contain brightness-0 dark:invert group-hover/tech:invert opacity-60 group-hover/tech:opacity-100 relative z-10 transition-all duration-300"
                />
              </div>
            ))}
          </div>
          <div
            className={`mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 ${
              isEven ? 'md:justify-start' : 'md:justify-end'
            }`}
          >
            <Link
              href={`/project/${work.slug}`}
              className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.12em] text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
            >
              {language === 'id' ? 'Lihat Detail' : 'View Detail'}
              <span aria-hidden="true">→</span>
            </Link>
            {work.url && (
              <a
                href={work.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              >
                <span className="text-[var(--accent)] underline">
                  {work.url.replace(/^https?:\/\//, '')}
                </span>
              </a>
            )}
            {work.urlLabel && !work.url && (
              <span className="text-sm text-[var(--muted)]">
                {work.urlLabel}
              </span>
            )}
          </div>
        </div>
      </div>
    </ScaleIn>
  );
}
