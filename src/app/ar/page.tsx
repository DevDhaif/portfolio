import type { Metadata } from 'next';
import { loadExperimentData } from '@/lib/experiments-data';
import { Home } from '@/components/site/home';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'ضيف الله الفروي | مهندس برمجيات',
  description:
    'ضيف الله الفروي، مهندس برمجيات. أجمع المتطلبات، وأخطط للعمل، وأبني أنظمة الويب بـ Laravel و React باللغتين العربية والإنجليزية. أحب التقنية المالية والعقار.',
  alternates: {
    canonical: 'https://devdhaif.vercel.app/ar',
    languages: { en: 'https://devdhaif.vercel.app', ar: 'https://devdhaif.vercel.app/ar' },
  },
  openGraph: { locale: 'ar_SA' },
};

export default async function ArabicHomePage() {
  const data = await loadExperimentData({ projectsLimit: 12, postsLimit: 3 });
  return <Home lang="ar" data={data} />;
}
