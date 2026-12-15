"use client";

import { FadeIn } from "./motion/FadeIn";
import { useLanguage } from "@/contexts/LanguageContext";

interface ContactProps {
  email: string;
  socialLinks?: {
    name: string;
    url: string;
  }[];
}

export function Contact({ email, socialLinks }: ContactProps) {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-32 md:py-48">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <FadeIn>
          <h2 className="text-[8vw] md:text-[5vw] lg:text-[4vw] font-sans leading-[1.1] tracking-tight text-[var(--foreground)] mb-12">
            {t('contact.letsConnect')}
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <a
            href={`mailto:${email}`}
            className="inline-block text-xl md:text-4xl lg:text-5xl text-[var(--foreground)] hover:text-[var(--accent)] hover:-translate-y-1 transition-all duration-300 mb-16 break-all"
          >
            {email}
          </a>
        </FadeIn>

        {socialLinks && socialLinks.length > 0 && (
          <FadeIn delay={0.4}>
            <div className="flex justify-center gap-8 md:gap-12">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm uppercase tracking-[0.15em] text-[var(--muted)] hover:text-[var(--foreground)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
