import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
    coverUrl,
    decodeSlug,
    getPublishedPost,
    hasArabic,
    localize,
    parseTags,
    postUrl,
    resolveLang,
} from '@/lib/blog/post';

const AUTHOR = 'Dhaifallah Alfarawi';

export async function generateMetadata({
    params,
    searchParams,
}: {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ lang?: string | string[] }>;
}): Promise<Metadata> {
    const [{ slug }, { lang: requested }] = await Promise.all([params, searchParams]);
    const post = await getPublishedPost(decodeSlug(slug));
    // Thrown here, before streaming starts, so the response is a real 404.
    if (!post) notFound();

    const lang = resolveLang(requested, post);
    const { title, description } = localize(post, lang);
    const tags = parseTags(post.tags);
    const cover = coverUrl(post.cover_image);
    const url = postUrl(post.slug, lang);

    return {
        title,
        description,
        keywords: tags,
        authors: [{ name: AUTHOR, url: 'https://devdhaif.vercel.app' }],
        alternates: {
            canonical: url,
            ...(hasArabic(post) && {
                languages: {
                    en: postUrl(post.slug, 'en'),
                    ar: postUrl(post.slug, 'ar'),
                    'x-default': postUrl(post.slug, 'en'),
                },
            }),
        },
        openGraph: {
            type: 'article',
            title,
            description,
            url,
            siteName: 'Dhaifallah Alfarawi',
            locale: lang === 'ar' ? 'ar_SA' : 'en_US',
            alternateLocale: hasArabic(post) ? (lang === 'ar' ? 'en_US' : 'ar_SA') : undefined,
            publishedTime: post.created_at,
            modifiedTime: post.updated_at || post.created_at,
            authors: [AUTHOR],
            tags,
            images: cover ? [{ url: cover, alt: title }] : undefined,
        },
        twitter: {
            card: 'summary_large_image',
            creator: '@devdhaif',
            title,
            description,
            images: cover ? [cover] : undefined,
        },
    };
}
