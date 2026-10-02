'use client';

import { use, useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { SketchFrame } from '@/components/sketch/sketch';
import { ContentRenderer } from '@/components/blog/ContentReader';
import { incrementViews, toggleLike } from '@/app/admin/blog/actions';
import { hasLikedPost, hasViewedPost, markPostAsViewed } from '@/utils/cookies';
import { BlogPostJsonLd } from '@/components/JsonLd/schemas';
import { Post } from '@/types';
import { useAnalytics } from '@/hooks/useAnalytics';
import { cn } from '@/lib/utils';

type Language = 'en' | 'ar';

export default function BlogPost({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug: encodedSlug } = use(params);
    const slug = decodeURIComponent(encodedSlug);
    const searchParams = useSearchParams();
    const { trackBlogPost, trackBlogInteraction } = useAnalytics();
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);
    const [coverImageUrl, setCoverImageUrl] = useState<string | null>(null);
    const [isLiking, setIsLiking] = useState(false);
    const [hasLiked, setHasLiked] = useState(false);
    const [language, setLanguage] = useState<Language>('en');
    const router = useRouter();
    const supabase = useMemo(() => createClient(), []);

    useEffect(() => {
        const lang = searchParams.get('lang');
        if (lang === 'ar') setLanguage('ar');
    }, [searchParams]);

    useEffect(() => {
        async function fetchPost() {
            try {
                const { data, error } = await supabase
                    .from('posts')
                    .select('*')
                    .eq('slug', slug)
                    .eq('published', true)
                    .single();

                if (error || !data) {
                    router.push('/404');
                    return;
                }

                setPost(data as Post);

                if (!hasViewedPost(data.id)) {
                    const viewed = await incrementViews(data.id);
                    if (viewed) markPostAsViewed(data.id);
                }

                setHasLiked(hasLikedPost(data.id));

                if (data.cover_image) {
                    if (data.cover_image.startsWith('http')) {
                        setCoverImageUrl(data.cover_image);
                    } else {
                        const {
                            data: { publicUrl },
                        } = supabase.storage
                            .from('blog-content')
                            .getPublicUrl(data.cover_image);
                        setCoverImageUrl(publicUrl);
                    }
                }
            } catch (error) {
                console.error('Error fetching post:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchPost();
    }, [slug, supabase, router]);

    useEffect(() => {
        if (post) {
            trackBlogPost({ title: post.title, slug: post.slug, tags: post.tags });
        }
    }, [post, trackBlogPost]);

    const handleLike = async () => {
        if (!post || isLiking || hasLiked) return;

        setIsLiking(true);
        try {
            const result = await toggleLike(post.id);
            if (result.error) {
                console.error('Like error:', result.error);
                return;
            }
            if (result.success) {
                setPost((prev) =>
                    prev ? { ...prev, likes_count: result.likes } : null
                );
                setHasLiked(true);
                trackBlogInteraction('like', post.slug);
            }
        } catch (error) {
            console.error('Like error:', error);
        } finally {
            setIsLiking(false);
        }
    };

    if (loading) return <PostLoading />;
    if (!post) return <PostNotFound />;

    const currentTitle =
        language === 'ar' && post.title_ar
            ? post.title_ar
            : post.title_en || post.title;
    const currentDescription =
        language === 'ar' && post.description_ar
            ? post.description_ar
            : post.description_en || post.description;
    const currentContent =
        language === 'ar' && post.content_ar
            ? post.content_ar
            : post.content_en || post.content;

    const formattedContent =
        typeof currentContent === 'string'
            ? JSON.parse(currentContent)
            : currentContent;

    const hasArabic = !!(post.title_ar || post.content_ar);
    const readingTime = calculateReadingTime(formattedContent);

    const switchLanguage = (lang: Language) => {
        setLanguage(lang);
        const url = new URL(window.location.href);
        if (lang === 'ar') url.searchParams.set('lang', 'ar');
        else url.searchParams.delete('lang');
        window.history.pushState({}, '', url.toString());
    };

    const formattedDate = new Date(post.created_at).toLocaleDateString(
        language === 'ar' ? 'ar-SA' : 'en-US',
        { year: 'numeric', month: 'long', day: 'numeric' }
    );

    const isAr = language === 'ar';

    return (
        <article className="page-narrow py-12 md:py-16" dir={isAr ? 'rtl' : 'ltr'} lang={language}>
            <BlogPostJsonLd post={post} />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <Link href="/blog" className="ink-link font-bold">
                    {isAr ? 'كل المقالات' : 'All posts'}
                </Link>

                {hasArabic && (
                    <div role="group" aria-label={isAr ? 'اللغة' : 'Language'} className="flex items-center gap-1">
                        {(['en', 'ar'] as const).map((l) => (
                            <button
                                key={l}
                                type="button"
                                onClick={() => switchLanguage(l)}
                                aria-pressed={language === l}
                                className={cn(
                                    'rounded-full px-3 py-0.5 font-bold transition-colors',
                                    language === l ? 'bg-accent text-ink' : 'text-ink-muted hover:text-ink'
                                )}
                            >
                                {l === 'en' ? 'English' : 'العربية'}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <header className="mt-12">
                <p className="text-ink-muted">
                    <time dateTime={post.created_at}>{formattedDate}</time>
                    <span className="mx-2 text-ink-faint">·</span>
                    {readingTime} {isAr ? 'دقائق قراءة' : 'min read'}
                </p>
                <h1 className="display mt-3 text-balance text-4xl leading-tight md:text-5xl">{currentTitle}</h1>
                {currentDescription && (
                    <p className="mt-5 text-pretty text-xl leading-relaxed text-ink-muted">{currentDescription}</p>
                )}
                {post.tags && post.tags.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                            <li key={tag}>
                                <Link
                                    href={`/blog?tag=${encodeURIComponent(tag)}`}
                                    className="tag transition-colors hover:border-ink hover:text-ink"
                                >
                                    {tag}
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </header>

            {coverImageUrl && (
                <figure className="relative mt-10 bg-paper-raised p-2">
                    <SketchFrame seed={`cover-${post.slug}`} />
                    <div className="relative aspect-video overflow-hidden bg-paper-sunken">
                        <Image
                            src={coverImageUrl}
                            alt=""
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 720px"
                            className="object-cover"
                        />
                    </div>
                </figure>
            )}

            <div className="mt-12">
                <ContentRenderer content={formattedContent} />
            </div>

            <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-8">
                <button
                    type="button"
                    onClick={handleLike}
                    disabled={isLiking || hasLiked}
                    aria-pressed={hasLiked}
                    className={cn(hasLiked ? 'btn-ink' : 'btn-paper', 'disabled:opacity-100')}
                >
                    <Heart className={cn('h-4 w-4', hasLiked && 'fill-current')} aria-hidden />
                    {hasLiked
                        ? isAr ? 'شكرًا!' : 'Thanks!'
                        : isAr ? 'أعجبني' : 'I liked this'}
                    <span className="font-normal opacity-70">{post.likes_count ?? 0}</span>
                </button>
                <Link href="/blog" className="ink-link font-bold">
                    {isAr ? 'اقرأ مقالًا آخر' : 'Read another post'}
                </Link>
            </footer>
        </article>
    );
}

function calculateReadingTime(content: any): number {
    const getTextContent = (node: any): string => {
        if (!node) return '';
        if (typeof node === 'string') return node;
        if (node.text) return node.text;
        if (node.content && Array.isArray(node.content)) {
            return node.content.map(getTextContent).join(' ');
        }
        return '';
    };
    const text = getTextContent(content);
    const wordCount = text.split(/\s+/).filter((w) => w.length > 0).length;
    return Math.max(1, Math.ceil(wordCount / 200));
}

function PostLoading() {
    return (
        <div className="page-narrow py-16" aria-busy="true">
            <div className="h-4 w-40 animate-pulse rounded bg-rule" />
            <div className="mt-6 h-10 w-full animate-pulse rounded bg-rule" />
            <div className="mt-3 h-10 w-2/3 animate-pulse rounded bg-rule" />
            <div className="mt-10 aspect-video w-full animate-pulse rounded bg-rule" />
        </div>
    );
}

function PostNotFound() {
    return (
        <div className="page-narrow py-24">
            <h1 className="display text-4xl">This post is not here.</h1>
            <p className="mt-4 text-lg text-ink-muted">It might have been moved or unpublished.</p>
            <Link href="/blog" className="ink-link mt-8 inline-block font-bold">
                See all posts
            </Link>
        </div>
    );
}
