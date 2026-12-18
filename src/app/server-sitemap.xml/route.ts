import { getServerSideSitemap } from 'next-sitemap';
import type { ISitemapField } from 'next-sitemap';
import { createPublicClient } from '@/utils/supabase/public';
import { SITE_URL, postUrl } from '@/lib/blog/post';

export const revalidate = 3600;

export async function GET() {
    const supabase = createPublicClient();

    const [posts, arabicPosts, projects] = await Promise.all([
        supabase
            .from('posts')
            .select('slug, updated_at, created_at')
            .eq('published', true)
            .order('created_at', { ascending: false }),
        supabase
            .from('posts')
            .select('slug')
            .eq('published', true)
            .not('title_ar', 'is', null)
            .not('content_ar', 'is', null),
        supabase
            .from('projects')
            .select('id, updated_at, created_at')
            .order('created_at', { ascending: false }),
    ]);

    // Fail loudly so a cached empty sitemap never replaces a good one.
    const error = posts.error ?? arabicPosts.error ?? projects.error;
    if (error) throw new Error(`Sitemap query failed: ${error.message}`);

    const hasArabic = new Set((arabicPosts.data ?? []).map((p) => p.slug));

    const blogFields: ISitemapField[] = (posts.data ?? []).flatMap((post) => {
        const lastmod = post.updated_at || post.created_at;
        const en: ISitemapField = { loc: postUrl(post.slug, 'en'), lastmod, changefreq: 'weekly', priority: 0.8 };
        if (!hasArabic.has(post.slug)) return [en];
        return [en, { ...en, loc: postUrl(post.slug, 'ar') }];
    });

    const projectFields: ISitemapField[] = (projects.data ?? []).map((project) => ({
        loc: `${SITE_URL}/projects/${project.id}`,
        lastmod: project.updated_at || project.created_at,
        changefreq: 'monthly',
        priority: 0.7,
    }));

    const staticPages: ISitemapField[] = [
        { loc: SITE_URL, changefreq: 'weekly', priority: 1.0 },
        { loc: `${SITE_URL}/ar`, changefreq: 'weekly', priority: 0.9 },
        { loc: `${SITE_URL}/blog`, lastmod: posts.data?.[0]?.created_at, changefreq: 'weekly', priority: 0.9 },
    ];

    return getServerSideSitemap([...staticPages, ...blogFields, ...projectFields]);
}
