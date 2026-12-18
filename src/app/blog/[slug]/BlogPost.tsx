import Link from 'next/link';
import Image from 'next/image';
import 'highlight.js/styles/tokyo-night-dark.css';
import '@/styles/tiptap-styles.css';
import { SketchFrame } from '@/components/sketch/sketch';
import { CodeCopyEnhancer } from '@/components/blog/CodeCopyEnhancer';
import { BlogPostJsonLd } from '@/components/JsonLd/schemas';
import {
    coverUrl,
    hasArabic,
    localize,
    parseTags,
    postPath,
    postUrl,
    readingMinutes,
    type Lang,
} from '@/lib/blog/post';
import { renderPostHtml } from '@/lib/blog/render';
import type { Post } from '@/types';
import { cn } from '@/lib/utils';
import { PostActions } from './PostActions';

const PROSE_CLASSES =
    'prose prose-lg max-w-none prose-slate prose-headings:text-slate-900 prose-headings:font-bold prose-p:text-slate-900 prose-p:leading-relaxed prose-p:text-lg prose-a:text-blue-600 prose-a:font-semibold prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-900 prose-strong:font-bold prose-code:text-blue-700 prose-code:bg-blue-50 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-code:font-semibold prose-code:before:content-none prose-code:after:content-none prose-pre:bg-slate-900 prose-pre:text-slate-100 prose-blockquote:border-l-4 prose-blockquote:border-l-blue-600 prose-blockquote:bg-blue-50 prose-blockquote:text-slate-900 prose-blockquote:font-medium prose-img:rounded-xl prose-img:shadow-lg prose-hr:border-slate-300 prose-ul:text-slate-900 prose-ol:text-slate-900 prose-li:text-slate-900 prose-li:text-lg';

export default function BlogPost({ post, lang }: { post: Post; lang: Lang }) {
    const isAr = lang === 'ar';
    const { title, description, content } = localize(post, lang);
    const tags = parseTags(post.tags);
    const cover = coverUrl(post.cover_image);
    const html = renderPostHtml(content);
    const formattedDate = new Date(post.created_at).toLocaleDateString(isAr ? 'ar-SA' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'Asia/Riyadh',
    });

    return (
        <article className="page-narrow py-12 md:py-16" dir={isAr ? 'rtl' : 'ltr'} lang={lang}>
            <BlogPostJsonLd
                title={title}
                description={description}
                url={postUrl(post.slug, lang)}
                image={cover}
                lang={lang}
                tags={tags}
                publishedAt={post.created_at}
                modifiedAt={post.updated_at || post.created_at}
            />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <Link href="/blog" className="ink-link font-bold">
                    {isAr ? 'كل المقالات' : 'All posts'}
                </Link>

                {hasArabic(post) && (
                    <nav aria-label={isAr ? 'اللغة' : 'Language'} className="flex items-center gap-1">
                        {(['en', 'ar'] as const).map((l) => (
                            <Link
                                key={l}
                                href={postPath(post.slug, l)}
                                hrefLang={l}
                                lang={l}
                                scroll={false}
                                aria-current={lang === l ? 'page' : undefined}
                                className={cn(
                                    'rounded-full px-3 py-0.5 font-bold transition-colors',
                                    lang === l ? 'bg-accent text-ink' : 'text-ink-muted hover:text-ink'
                                )}
                            >
                                {l === 'en' ? 'English' : 'العربية'}
                            </Link>
                        ))}
                    </nav>
                )}
            </div>

            <header className="mt-12">
                <p className="text-ink-muted">
                    <time dateTime={post.created_at}>{formattedDate}</time>
                    <span className="mx-2 text-ink-faint">·</span>
                    {readingMinutes(content)} {isAr ? 'دقائق قراءة' : 'min read'}
                </p>
                <h1 className="display mt-3 text-balance text-4xl leading-tight md:text-5xl">{title}</h1>
                {description && (
                    <p className="mt-5 text-pretty text-xl leading-relaxed text-ink-muted">{description}</p>
                )}
                {tags.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-2">
                        {tags.map((tag) => (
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

            {cover && (
                <figure className="relative mt-10 bg-paper-raised p-2">
                    <SketchFrame seed={`cover-${post.slug}`} />
                    <div className="relative aspect-video overflow-hidden bg-paper-sunken">
                        <Image
                            src={cover}
                            alt=""
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 720px"
                            className="object-cover"
                        />
                    </div>
                </figure>
            )}

            <CodeCopyEnhancer>
                <div className="content-reader tiptap-content mt-12">
                    <div className={PROSE_CLASSES} dangerouslySetInnerHTML={{ __html: html }} />
                </div>
            </CodeCopyEnhancer>

            <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-8">
                <PostActions
                    postId={post.id}
                    slug={post.slug}
                    title={title}
                    tags={tags}
                    initialLikes={post.likes_count ?? 0}
                    isAr={isAr}
                />
                <Link href="/blog" className="ink-link font-bold">
                    {isAr ? 'اقرأ مقالًا آخر' : 'Read another post'}
                </Link>
            </footer>
        </article>
    );
}
