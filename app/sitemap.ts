import type { MetadataRoute } from 'next';
import { PROJECTS } from '@/lib/projects';

const BASE_URL = 'https://jimmywiraarbaa.netlify.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/project`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...PROJECTS.map((project) => ({
      url: `${BASE_URL}/project/${project.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
