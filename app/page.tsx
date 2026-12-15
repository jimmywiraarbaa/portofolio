'use client';

import { Suspense } from 'react';
import { useLenis } from '@/hooks/useLenis';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import dynamic from 'next/dynamic';
import { PROJECTS } from '@/lib/projects';

// Lazy load below-the-fold sections with height placeholder so Works images stay lazy
const Intro = dynamic(
  () => import('@/components/Intro').then(mod => ({ default: mod.Intro })),
  { loading: () => <div className="min-h-screen" /> }
);
const Works = dynamic(() => import('@/components/Works').then(mod => ({ default: mod.Works })));
const About = dynamic(() => import('@/components/About').then(mod => ({ default: mod.About })));
const Contact = dynamic(() => import('@/components/Contact').then(mod => ({ default: mod.Contact })));
const Footer = dynamic(() => import('@/components/Footer').then(mod => ({ default: mod.Footer })));
const CustomCursor = dynamic(
  () => import('@/components/CustomCursor').then(mod => ({ default: mod.CustomCursor })),
  { ssr: false }
);

const FEATURED_WORKS = PROJECTS.slice(0, 3);

const INTRO_DATA = {
  heading: 'Available for Remote Work',
  subHeading: 'Tech Stack',
  techStack: [
    { name: 'Laravel', icon: 'laravel' },
    { name: 'React', icon: 'react' },
    { name: 'Next.js', icon: 'nextjs' },
    { name: 'Golang', icon: 'golang' },
    { name: 'MySQL', icon: 'mysql' },
    { name: 'PostgreSQL', icon: 'postgresql' },
    { name: 'Postman', icon: 'postman' },
    { name: 'Flutter', icon: 'flutter' },
    { name: 'Python', icon: 'python' },
  ],
};

const EDUCATION_DATA = {
  heading: 'Education',
  tabs: [
    {
      id: 'formal',
      label: 'education.formal',
      shortDescription:
        'Academic background and formal training in computer science and design.',
      description: 'education.formal.description',
      institution: 'education.formal.institution',
      year: 'education.formal.year',
      gpa: 'education.formal.gpa',
      details: [
        'education.formal.detail1',
        'education.formal.detail2',
        'education.formal.detail3',
      ],
      image: '/images/edu-formal.jpg',
    },
    {
      id: 'non-formal',
      label: 'education.nonFormal',
      image: '/images/panda-sleepy.png',
      message: 'Admin malas flexing, sekian terimakasih',
    },
    {
      id: 'courses',
      label: 'education.courses',
      image: 'https://media.tenor.com/I52W87bM7K8AAAAi/anime-aaaa.gif',
      message: 'Udah dibilang admin malas flexing, KIMAK!!!!',
    },
  ],
};

const CONTACT_DATA = {
  email: 'jimmywiraarbaa03@gmail.com',
  socialLinks: [
    { name: 'Instagram', url: 'https://www.instagram.com/wiraarbaa_' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/jimmy-wira-arbaa/' },
    { name: 'Github', url: 'https://github.com/jimmywiraarbaa' },
  ],
};

// Hero videos - rotate automatically
const HERO_VIDEOS = [
  {
    webm: '/videos/hero.webm',
    mp4: '/videos/hero.mp4',
  },
  {
    webm: '/videos/hero2.webm',
    mp4: '/videos/hero2.mp4',
  },
];

export default function HomePage() {
  // Initialize Lenis smooth scrolling
  useLenis({ duration: 1.2 });

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero
          videos={HERO_VIDEOS}
          title="JIMMY"
          tagline="Smart Digital Solutions for Modern Business"
        />

        {/* Intro Section */}
        <div className="below-fold">
          <Intro
            heading={INTRO_DATA.heading}
            subHeading={INTRO_DATA.subHeading}
            techStack={INTRO_DATA.techStack}
          />
        </div>

        {/* Works Section - Lazy loaded */}
        <div className="below-fold">
          <Suspense fallback={null}>
            <Works works={FEATURED_WORKS} />
          </Suspense>
        </div>

        {/* Education Section - Lazy loaded */}
        <div className="below-fold">
          <Suspense fallback={null}>
            <About heading={EDUCATION_DATA.heading} tabs={EDUCATION_DATA.tabs} />
          </Suspense>
        </div>

        {/* Contact Section - Lazy loaded */}
        <div className="below-fold">
          <Suspense fallback={null}>
            <Contact
              email={CONTACT_DATA.email}
              socialLinks={CONTACT_DATA.socialLinks}
            />
          </Suspense>
        </div>

        {/* Footer - Lazy loaded */}
        <div className="below-fold">
          <Suspense fallback={null}>
            <Footer name="JIMMY" />
          </Suspense>
        </div>
      </main>

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />

      {/* Custom Cursor (desktop only, lazy loaded) */}
      <CustomCursor />
    </>
  );
}
