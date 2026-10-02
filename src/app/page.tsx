import type { Metadata } from 'next';
import { loadExperimentData } from '@/lib/experiments-data';
import { Home } from '@/components/site/home';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Dhaifallah Alfarawi | Software Engineer',
  description:
    'Dhaifallah Alfarawi (ضيف الله الفروي), software engineer. I gather requirements, plan the work, and build web systems with Laravel and React, in Arabic and English. I enjoy fintech and real estate.',
  alternates: {
    canonical: 'https://devdhaif.vercel.app',
    languages: { en: 'https://devdhaif.vercel.app', ar: 'https://devdhaif.vercel.app/ar' },
  },
};

export default async function HomePage() {
  const data = await loadExperimentData({ projectsLimit: 12, postsLimit: 3 });
  return <Home lang="en" data={data} />;
}
