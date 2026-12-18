import type { Metadata } from 'next';
import { createPublicClient } from '@/utils/supabase/public';
import Link from 'next/link';
import Image from 'next/image';
import { Suspense } from 'react';
import { BlogPageProps, Post } from '@/types';
import { Underlined } from '@/components/sketch/sketch';

export async function generateMetadata({ searchParams }: BlogPageProps): Promise<Metadata> {
    const { search } = await searchParams;
    return {
        title: 'Blog: Field notes on web engineering',
        description:
            'Articles, deep-dives, and practical notes on React, Next.js, TypeScript, and modern frontend architecture.',
        // Tag filters are views of the same list; search results are thin pages.
        alternates: { canonical: '/blog' },
        ...(search && { robots: { index: false, follow: true } }),
    };
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
    const resolvedParams = await searchParams;
    const tag = resolvedParams?.tag || '';
    const search = resolvedParams?.search || '';

    return (
        <section className="container-dev py-14 md:py-20">
            <header className="max-w-2xl">
                <h1 className="display text-5xl md:text-6xl">
                    <Underlined seed="blog-title" animate>
                        Writing
                    </Underlined>
                </h1>
                <p className="mt-8 text-lg leading-relaxed text-ink-muted">
                    Practical notes on React, Next.js, TypeScript, and the small details that make an
                    interface feel right. Some posts are in Arabic too.
                </p>
            </header>

            <Suspense fallback={<PostsSkeleton />}>
                <PostsList tag={tag} search={search} />
            </Suspense>
        </section>
    );
}

/** Keeps user input from breaking out of the PostgREST `or` filter. */
function toSafeSearch(input: string): string {
    return input.replace(/[^\p{L}\p{N}\s\-_.']/gu, ' ').trim().slice(0, 80);
}

function parseTags(tags: unknown): string[] {
    if (Array.isArray(tags)) return tags.filter(Boolean).map(String);
    if (typeof tags !== 'string') return [];
    try {
        const parsed = JSON.parse(tags);
        return (Array.isArray(parsed) ? parsed : [parsed]).filter(Boolean).map(String);
    } catch {
        return tags
            .replace(/[\[\]"]/g, '')
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean);
    }
}

async function PostsList({ tag, search }: { tag: string; search: string }) {
    const supabase = createPublicClient();
    const safeSearch = toSafeSearch(search);

    let query = supabase
        .from('posts')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });

    if (safeSearch) {
        query = query.or(
            `title.ilike.%${safeSearch}%,description.ilike.%${safeSearch}%,title_ar.ilike.%${safeSearch}%`
        );
    }

    const { data: posts, error } = await query;

    if (error) {
        return <Notice>Posts could not load. Refresh the page to try again.</Notice>;
    }

    const processed: Post[] = (posts ?? []).map((post: Post) => {
        let cover = post.cover_image;
        if (cover && !cover.startsWith('http')) {
            cover = supabase.storage.from('blog-content').getPublicUrl(cover).data.publicUrl;
        }
        return { ...post, cover_image: cover, tags: parseTags(post.tags) };
    });

    const allTags = Array.from(new Set(processed.flatMap((p) => p.tags))).sort((a, b) =>
        a.localeCompare(b)
    );
    const visible = tag
        ? processed.filter((p) => p.tags.some((t) => t.toLowerCase() === tag.toLowerCase()))
        : processed;

    return (
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_15rem] lg:gap-16">
            <div className="lg:order-1">
                {(tag || safeSearch) && (
                    <p className="mb-6 text-ink-muted">
                        {visible.length} {visible.length === 1 ? 'post' : 'posts'}
                        {tag && (
                            <>
                                {' '}
                                tagged <span className="marker font-bold text-ink">{tag}</span>
                            </>
                        )}
                        {safeSearch && (
                            <>
                                {' '}
                                matching <span className="marker font-bold text-ink">{safeSearch}</span>
                            </>
                        )}
                        .{' '}
                        <Link href="/blog" className="ink-link">
                            Show all
                        </Link>
                    </p>
                )}

                {visible.length === 0 ? (
                    <Notice>
                        Nothing here yet.{' '}
                        <Link href="/blog" className="ink-link">
                            See every post
                        </Link>
                        .
                    </Notice>
                ) : (
                    <ul>
                        {visible.map((post, i) => (
                            <PostRow key={post.id} post={post} priority={i < 2} />
                        ))}
                    </ul>
                )}
            </div>

            <aside className="space-y-10 lg:order-2">
                <form action="/blog" role="search">
                    <label htmlFor="blog-search" className="hand text-lg text-ink-muted">
                        Looking for something?
                    </label>
                    <input
                        id="blog-search"
                        type="search"
                        name="search"
                        defaultValue={search}
                        placeholder="Search posts"
                        autoComplete="off"
                        className="wobble mt-2 w-full bg-paper-raised px-4 py-2.5 text-base outline-none placeholder:text-ink-faint focus-visible:outline-2 focus-visible:outline-signal"
                    />
                    {tag && <input type="hidden" name="tag" value={tag} />}
                </form>

                {allTags.length > 0 && (
                    <div>
                        <h2 className="hand text-lg text-ink-muted">Topics</h2>
                        <ul className="mt-3 flex flex-wrap gap-2">
                            {allTags.map((t) => {
                                const active = t.toLowerCase() === tag.toLowerCase();
                                return (
                                    <li key={t}>
                                        <Link
                                            href={active ? '/blog' : `/blog?tag=${encodeURIComponent(t)}`}
                                            aria-current={active ? 'true' : undefined}
                                            className={
                                                active
                                                    ? 'tag border-ink bg-accent font-bold text-ink'
                                                    : 'tag transition-colors hover:border-ink hover:text-ink'
                                            }
                                        >
                                            {t}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                )}
            </aside>
        </div>
    );
}

function PostRow({ post, priority }: { post: Post; priority: boolean }) {
    const date = new Date(post.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
    const title = post.title_en || post.title || post.title_ar;
    const description = post.description_en || post.description || post.description_ar;

    return (
        <li className="border-b border-rule first:border-t">
            <Link href={`/blog/${post.slug}`} className="group grid gap-5 py-7 sm:grid-cols-[1fr_9rem] sm:items-start">
                <div>
                    <time dateTime={post.created_at} className="text-sm text-ink-faint">
                        {date}
                    </time>
                    <h2 className="ltr:text-left rtl:text-right display mt-1 text-2xl leading-snug group-hover:text-signal" dir="auto">
                        {title}
                    </h2>
                    {description && (
                        <p className="ltr:text-left rtl:text-right mt-2 line-clamp-2 leading-relaxed text-ink-muted" dir="auto">
                            {description}
                        </p>
                    )}
                    {post.title_ar && post.title_en && (
                        <p className="mt-2 text-sm text-ink-faint">English · العربية</p>
                    )}
                </div>
                {post.cover_image && (
                    <div className="relative hidden aspect-[4/3] overflow-hidden rounded-md border border-rule bg-paper-sunken sm:block">
                        <Image
                            src={post.cover_image}
                            alt=""
                            fill
                            sizes="144px"
                            priority={priority}
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>
                )}
            </Link>
        </li>
    );
}

function Notice({ children }: { children: React.ReactNode }) {
    return <p className="text-lg text-ink-muted">{children}</p>;
}

function PostsSkeleton() {
    return (
        <ul className="mt-12 max-w-3xl" aria-hidden>
            {Array.from({ length: 4 }).map((_, i) => (
                <li key={i} className="space-y-3 border-b border-rule py-7">
                    <div className="h-3 w-28 animate-pulse rounded bg-rule" />
                    <div className="h-6 w-3/4 animate-pulse rounded bg-rule" />
                    <div className="h-4 w-full animate-pulse rounded bg-rule" />
                </li>
            ))}
        </ul>
    );
}
