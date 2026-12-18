import { notFound } from 'next/navigation';
import { decodeSlug, getPublishedPost, resolveLang } from '@/lib/blog/post';
import { generateMetadata } from './generateMetadata';
import BlogPost from './BlogPost';

export { generateMetadata };

export default async function BlogPostPage({
    params,
    searchParams,
}: {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ lang?: string | string[] }>;
}) {
    const [{ slug }, { lang }] = await Promise.all([params, searchParams]);
    const post = await getPublishedPost(decodeSlug(slug));
    if (!post) notFound();

    return <BlogPost post={post} lang={resolveLang(lang, post)} />;
}
