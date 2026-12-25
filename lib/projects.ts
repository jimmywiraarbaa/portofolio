export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string | null;
  tech: string[];
  url?: string;
  urlLabel?: string;
}

export const TECH_COLORS: Record<string, string> = {
  laravel: '#F53002',
  react: '#57C4DC',
  golang: '#79D4FD',
  mysql: '#F29111',
  postgresql: '#336791',
  postman: '#FF6C37',
  flutter: '#17B9FD',
  nextjs: '#000000',
  python: '#F7CA3F',
  docker: '#2496ED',
  inertia: '#9553E9',
  keycloak: '#4D4D4D',
  livekit: '#FFFFFF',
  livewire: '#4E56A6',
  redis: '#FF4438',
  typescript: '#3178C6',
  pgvector: '#336791',
};

export function techIconSrc(tech: string): string {
  const slug = tech.toLowerCase().replace(/[\s.]/g, '');
  return `/logos/${slug}.svg`;
}

export const PROJECTS: Project[] = [
  {
    id: '9',
    slug: 'padang-dcc',
    title: 'Padang Development Control Center',
    category: 'works.pdcc.category',
    description: 'works.pdcc.description',
    image: '/images/pdcc.png',
    tech: ['React', 'TypeScript', 'Golang', 'PostgreSQL', 'Docker'],
    url: 'https://dcc.padang.go.id/',
  },
  {
    id: '4',
    slug: 'r5m-panel',
    title: 'R5M Panel — Erlimaem',
    category: 'works.r5m.category',
    description: 'works.r5m.description',
    image: '/images/r5m-panel.png',
    tech: ['Laravel', 'Inertia', 'React', 'TypeScript', 'MySQL'],
    url: 'https://panel.erlimaem.com/',
  },
  {
    id: '5',
    slug: 'lbs-panel',
    title: 'LBS Panel — Lestari Buana Sakti',
    category: 'works.lbs.category',
    description: 'works.lbs.description',
    image: '/images/lbs.jpeg',
    tech: ['Laravel', 'Inertia', 'React', 'TypeScript', 'MySQL'],
    url: 'https://lestaribuanasakti.com/',
  },
  {
    id: '7',
    slug: 'tp-pkk-padang',
    title: 'TP-PKK Kota Padang',
    category: 'works.tppkk.category',
    description: 'works.tppkk.description',
    image: '/images/mockup-tppkk.png',
    tech: ['Laravel', 'React', 'MySQL'],
    url: 'https://tp-pkk.padang.go.id/',
  },
  {
    id: '8',
    slug: 'tracking-app-satpol-pp',
    title: 'Tracking App Satpol PP',
    category: 'works.tracking.category',
    description: 'works.tracking.description',
    image: '/images/mockup-trackingapp.png',
    tech: ['Flutter', 'Next.js', 'Golang', 'PostgreSQL'],
    urlLabel: 'Website Internal Pemerintah',
  },
  {
    id: '6',
    slug: 'simpeg-padang',
    title: 'Simpeg Pemko Padang',
    category: 'works.simpeg.category',
    description: 'works.simpeg.description',
    image: '/images/simpeg.png',
    tech: ['Laravel', 'Livewire', 'MySQL', 'Keycloak'],
    urlLabel: 'Website Internal',
  },
  {
    id: '1',
    slug: 'padang-mobile',
    title: 'Padang Mobile',
    category: 'works.padangMobile.category',
    description: 'works.padangMobile.description',
    image: null,
    tech: ['Flutter', 'Golang', 'Laravel', 'MySQL'],
    urlLabel: 'Play Store / App Store',
  },
  {
    id: '2',
    slug: 'smart-surau',
    title: 'Smart Surau — Presensi Wajah',
    category: 'works.smartSurau.category',
    description: 'works.smartSurau.description',
    image: null,
    tech: ['Golang', 'Python', 'Flutter', 'PostgreSQL', 'pgvector'],
    urlLabel: 'Add-on Padang Mobile',
  },
  {
    id: '3',
    slug: 'rembug',
    title: 'Rembug — Video Conference',
    category: 'works.rembug.category',
    description: 'works.rembug.description',
    image: null,
    tech: ['Next.js', 'React', 'Golang', 'Redis', 'LiveKit', 'Docker'],
    urlLabel: 'Website Internal Pemerintah',
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
