import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import type { JSONContent } from '@tiptap/core';
import { createPublicClient } from '@/utils/supabase/public';
import type { Post } from '@/types';

export const SITE_URL = 'https://devdhaif.vercel.app';
export const POSTS_CACHE_TAG = 'posts';

export type Lang = 'en' | 'ar';

const fetchPublishedPost = unstable_cache(
    async (slug: string): Promise<Post | null> => {
        const { data, error } = await createPublicClient()
            .from('posts')
            .select('*')
            .eq('slug', slug)
            .eq('published', true)
            .maybeSingle();

        if (error) throw new Error(`Failed to load post "${slug}": ${error.message}`);
        return data as Post | null;
    },
    ['published-post-by-slug'],
    { revalidate: 300, tags: [POSTS_CACHE_TAG] }
);

/** Deduplicated per request, so generateMetadata and the page share one fetch. */
export const getPublishedPost = cache((slug: string) => fetchPublishedPost(slug));

export function decodeSlug(slug: string): string {
    try {
        return decodeURIComponent(slug);
    } catch {
        return slug;
    }
}

export function hasArabic(post: Post): boolean {
    return Boolean(post.title_ar && post.content_ar);
}

export function resolveLang(requested: string | string[] | undefined, post: Post): Lang {
    return requested === 'ar' && hasArabic(post) ? 'ar' : 'en';
}

export function postPath(slug: string, lang: Lang = 'en'): string {
    const path = `/blog/${encodeURIComponent(slug)}`;
    return lang === 'ar' ? `${path}?lang=ar` : path;
}

export function postUrl(slug: string, lang: Lang = 'en'): string {
    return `${SITE_URL}${postPath(slug, lang)}`;
}

export function coverUrl(cover: string | null | undefined): string | null {
    if (!cover) return null;
    if (cover.startsWith('http')) return cover;
    return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/blog-content/${cover}`;
}

export function parseTags(tags: unknown): string[] {
    if (Array.isArray(tags)) return tags.filter(Boolean).map(String);
    if (typeof tags !== 'string') return [];
    try {
        const parsed = JSON.parse(tags);
        return (Array.isArray(parsed) ? parsed : [parsed]).filter(Boolean).map(String);
    } catch {
        return tags
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean);
    }
}

export interface LocalizedPost {
    title: string;
    description: string;
    content: JSONContent;
}

export function localize(post: Post, lang: Lang): LocalizedPost {
    const ar = lang === 'ar';
    const raw = (ar && post.content_ar) || post.content_en || post.content;
    return {
        title: (ar && post.title_ar) || post.title_en || post.title,
        description: (ar && post.description_ar) || post.description_en || post.description || '',
        content: parseContent(raw),
    };
}

function parseContent(raw: unknown): JSONContent {
    if (!raw) return { type: 'doc', content: [] };
    if (typeof raw !== 'string') return raw as JSONContent;
    try {
        return JSON.parse(raw) as JSONContent;
    } catch {
        return { type: 'doc', content: [] };
    }
}

export function readingMinutes(doc: JSONContent): number {
    const text = (node: JSONContent): string =>
        node.text ?? (node.content ?? []).map(text).join(' ');
    const words = text(doc).split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
}
