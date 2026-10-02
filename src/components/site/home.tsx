import Image from 'next/image';
import Link from 'next/link';
import type { ExperimentData } from '@/lib/experiments-data';
import { pickPostTitle } from '@/lib/experiments-data';
import { SOCIAL_LINKS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { SketchFrame, Underlined } from '@/components/sketch/sketch';
import { HeroArt } from '@/components/sketch/hero-art';
import {
    Coins,
    Dots,
    Envelope,
    House,
    IconAI,
    IconRequirements,
    IconPlan,
    IconSystem,
    Laptop,
    PaperPlane,
    Ring,
    Rocket,
    Spiral,
    Squiggle,
    Star,
    TimelineLine,
} from '@/components/sketch/doodles';
import { COPY, CV_HREF, type Lang, type Marked } from './copy';

const FEATURED = 5;
const SERVICE_ICONS = [IconRequirements, IconPlan, IconSystem, IconAI];
const INTEREST_ART = [Coins, House, Rocket];

export function Home({ lang, data }: { lang: Lang; data: ExperimentData }) {
    const t = COPY[lang];
    const { projects, posts, certificates } = data;
    const featured = projects.slice(0, FEATURED);
    const rest = projects.slice(FEATURED);
    const dateFmt = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA-u-ca-gregory' : 'en-US', {
        month: 'short',
        year: 'numeric',
    });

    return (
        <>
            {/* Hero */}
            <section className="container-dev grid items-center gap-10 pb-16 pt-12 md:grid-cols-[1.1fr_1fr] md:pb-24 md:pt-20">
                <div>
                    <p className="text-ink-muted">{t.hero.kicker}</p>
                    <h1 className="display mt-3 text-[2.75rem] leading-tight md:text-6xl">
                        {t.hero.hi}{' '}
                        <span className="whitespace-nowrap">
                            <Underlined seed={`hero-name-${lang}`} animate delay={400}>
                                {t.hero.name}
                            </Underlined>
                            .
                        </span>
                    </h1>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted md:text-xl">{t.hero.body}</p>
                    <div className="mt-8 flex flex-wrap items-center gap-6">
                        <a href="#work" className="btn-paper">
                            {t.hero.seeWork} <span aria-hidden>{'↓︎'}</span>
                        </a>
                        <a href={CV_HREF} download="Dhaifallah-Alfarawi-CV.pdf" className="ink-link font-bold">
                            {t.hero.cv} <Out />
                        </a>
                    </div>
                </div>
                <HeroArt note={t.hero.art} label={t.hero.artLabel} className="mx-auto w-full max-w-[440px]" />
            </section>

            {/* How I help */}
            <section data-sketch className="container-dev relative py-12 md:py-16">
                <Deco className="end-[6%] top-10 w-24 text-signal">
                    <Squiggle className="float-b" />
                </Deco>
                <Title value={t.services.title} />
                <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                    {t.services.items.map((s, i) => {
                        const Icon = SERVICE_ICONS[i];
                        return (
                            <li key={s.title} className="group">
                                <Icon className="wiggle h-16 w-16" />
                                <h3 className="display mt-4 text-xl">{s.title}</h3>
                                <p className="mt-2 leading-relaxed text-ink-muted">{s.body}</p>
                            </li>
                        );
                    })}
                </ul>
            </section>

            {/* Work */}
            <section id="work" data-sketch className="container-dev relative py-12 md:py-16">
                <Deco className="end-[4%] top-8 w-14">
                    <Star className="spin-slow" />
                </Deco>
                <Title value={t.work.title} />
                <p className="mt-3 text-lg text-ink-muted">{t.work.intro}</p>

                {projects.length === 0 ? (
                    <p className="mt-8 text-ink-muted">{t.work.empty}</p>
                ) : (
                    <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-6">
                        {featured.map((p, i) => (
                            <li key={p.id} className={i < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
                                <Link
                                    href={`/projects/${p.id}`}
                                    className={cn(
                                        'group block transition-transform duration-300 hover:-translate-y-1',
                                        i % 2 ? 'hover:rotate-[0.8deg]' : 'hover:-rotate-[0.8deg]'
                                    )}
                                >
                                    <span className="relative block bg-paper-raised p-1.5">
                                        <SketchFrame seed={`proj-${p.id}`} strokeWidth={1.8} className="transition-colors group-hover:text-signal" />
                                        <span className="relative block aspect-[16/10] overflow-hidden bg-paper-sunken">
                                            {p.mainImage && (
                                                <Image
                                                    src={p.mainImage}
                                                    alt=""
                                                    fill
                                                    sizes={i < 2 ? '(max-width: 768px) 100vw, 520px' : '(max-width: 768px) 100vw, 340px'}
                                                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                                                    priority={i < 2}
                                                />
                                            )}
                                        </span>
                                    </span>
                                    <span className={cn('display mt-5 block ltr:text-left rtl:text-right', i < 2 ? 'text-2xl' : 'text-xl')} dir="auto">
                                        {p.name}
                                    </span>
                                    <span className="mt-2 line-clamp-2 leading-relaxed text-ink-muted ltr:text-left rtl:text-right" dir="auto">
                                        {p.description}
                                    </span>
                                    <span className="mt-3 block text-sm text-ink-faint ltr:text-left rtl:text-right" dir="ltr">
                                        {p.skills.slice(0, 3).join(' · ')}
                                    </span>
                                    <span className="mt-3 inline-block font-bold text-signal underline decoration-signal/40 underline-offset-4 group-hover:decoration-signal">
                                        {t.work.view} <Out />
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}

                {rest.length > 0 && (
                    <Fold
                        title={t.work.more}
                        hint={
                            <>
                                <bdi>{rest.slice(0, 2).map((p) => p.name).join(' · ')}</bdi> · {t.work.andMore}
                            </>
                        }
                    >
                        <ul className="grid gap-x-10 sm:grid-cols-2">
                            {rest.map((p) => (
                                <li key={p.id} className="border-b border-dashed border-rule-strong">
                                    <Link href={`/projects/${p.id}`} className="group block py-3">
                                        <span className="block font-bold group-hover:text-signal ltr:text-left rtl:text-right" dir="auto">
                                            {p.name}
                                        </span>
                                        <span className="mt-0.5 line-clamp-1 text-sm text-ink-muted ltr:text-left rtl:text-right" dir="auto">
                                            {p.description}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </Fold>
                )}
            </section>

            {/* About, interests, experience */}
            <section id="about" data-sketch className="container-dev relative py-12 md:py-16">
                <Deco className="end-[8%] top-12 w-16">
                    <Dots className="float-a" />
                </Deco>
                <Title value={t.about.title} />
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">{t.about.body}</p>

                <h3 className="hand mt-10 text-xl text-ink-muted">{t.about.likeTitle}</h3>
                <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {t.about.likes.map((like, i) => {
                        const Art = INTEREST_ART[i];
                        return (
                            <li key={like.title} className="group relative flex items-center gap-5 bg-paper-raised p-5 lg:flex-col lg:items-start">
                                <SketchFrame seed={`like-${i}`} className="transition-colors group-hover:text-signal" />
                                <Art className="w-24 shrink-0 sm:w-28" />
                                <span>
                                    <span className="display block text-2xl">{like.title}</span>
                                    <span className="mt-1 block leading-relaxed text-ink-muted">{like.body}</span>
                                </span>
                            </li>
                        );
                    })}
                </ul>

                <h3 className="display mt-14 text-2xl">{t.about.experience}</h3>
                <ol className="relative mt-6 max-w-4xl">
                    <TimelineLine className="absolute inset-y-3 start-[2px] h-[calc(100%-1.5rem)] w-5" />
                    {t.jobs.map((job, i) => (
                        <li key={job.company} className="relative pb-10 ps-12 last:pb-0">
                            <Ring seed={`ring-${i}`} className={cn('absolute start-0 top-0.5 h-6 w-6', i === 0 && '[&_path]:fill-accent')} />
                            <p className="hand text-lg text-signal">{job.period}</p>
                            <h4 className="mt-1 text-xl font-bold">
                                {job.role} · {job.company}
                            </h4>
                            <p className="mt-2 max-w-2xl text-lg leading-relaxed text-ink-muted">{job.line}</p>
                            <ul className="mt-3 max-w-2xl space-y-1.5 ps-5">
                                {job.did.map((d) => (
                                    <li key={d} className="list-[circle] leading-relaxed marker:text-signal">
                                        {d}
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-3 text-sm text-ink-faint ltr:text-left rtl:text-right" dir="ltr">
                                {job.stack.join(' · ')}
                            </p>
                        </li>
                    ))}
                </ol>
                <a href={CV_HREF} download="Dhaifallah-Alfarawi-CV.pdf" className="ink-link mt-8 inline-block font-bold">
                    {t.about.full} <Out />
                </a>
            </section>

            {/* Tools */}
            <section className="container-dev py-12 md:py-16">
                <div className="group flex flex-col gap-6 rounded-[28px_10px_32px_12px/12px_30px_10px_28px] bg-accent/60 px-6 py-8 sm:flex-row sm:items-center sm:justify-between md:px-10">
                    <div>
                        <h2 className="display text-3xl">
                            {t.tools.title.text}
                            {t.tools.title.mark}
                        </h2>
                        <dl className="mt-5 space-y-2">
                            {t.tools.lines.map((line) => (
                                <div key={line.label} className="flex flex-wrap gap-x-3">
                                    <dt className="text-ink-muted">{line.label}:</dt>
                                    <dd className="font-bold">{line.items.join(' · ')}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <Laptop className="wiggle hidden w-36 shrink-0 sm:block" />
                </div>
            </section>

            {/* Writing */}
            <section id="writing" data-sketch className="container-dev relative py-12 md:py-16">
                <Deco className="end-[6%] top-10 w-14 text-signal">
                    <Spiral className="spin-slow" />
                </Deco>
                <Title value={t.writing.title} />
                {posts.length === 0 ? (
                    <p className="mt-6 text-ink-muted">{t.writing.empty}</p>
                ) : (
                    <ul className="mt-6 max-w-4xl">
                        {posts.map((post) => (
                            <li key={post.id} className="border-b border-rule">
                                <Link
                                    href={lang === 'ar' && post.title_ar ? `/blog/${post.slug}?lang=ar` : `/blog/${post.slug}`}
                                    className="group grid gap-1 py-4 sm:grid-cols-[8rem_1fr_auto] sm:items-baseline sm:gap-6"
                                >
                                    <time dateTime={post.created_at} className="text-sm text-ink-faint">
                                        {dateFmt.format(new Date(post.created_at))}
                                    </time>
                                    <span
                                        className="text-lg font-bold underline decoration-rule-strong underline-offset-4 group-hover:text-signal group-hover:decoration-signal ltr:text-left rtl:text-right"
                                        dir="auto"
                                    >
                                        {pickPostTitle(post, lang)}
                                    </span>
                                    <span className="hidden text-sm text-signal transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1 sm:inline">
                                        {t.writing.read} <Out />
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
                <Link href="/blog" className="ink-link mt-6 inline-block font-bold">
                    {t.writing.all} <Out />
                </Link>
            </section>

            {/* Certificates */}
            {certificates.length > 0 && (
                <section className="container-dev py-6">
                    <Fold title={t.certs.title} large>
                        <ul className="grid gap-x-10 sm:grid-cols-2">
                            {certificates.map((c) => (
                                <li key={c.id} className="border-b border-dashed border-rule-strong py-3">
                                    {c.urlLink ? (
                                        <a
                                            href={c.urlLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block font-bold hover:text-signal ltr:text-left rtl:text-right"
                                            dir="auto"
                                        >
                                            {c.title}
                                        </a>
                                    ) : (
                                        <span className="block font-bold ltr:text-left rtl:text-right" dir="auto">
                                            {c.title}
                                        </span>
                                    )}
                                    <span className="block text-sm text-ink-muted ltr:text-left rtl:text-right" dir="auto">
                                        {c.source}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </Fold>
                </section>
            )}

            {/* Contact */}
            <section id="contact" className="container-dev group pb-20 pt-14 md:pb-28 md:pt-20">
                <div className="flex flex-wrap items-center gap-6">
                    <h2 className="display text-4xl md:text-5xl">
                        {t.contact.title.text}
                        <span className="marker-sky">{t.contact.title.mark}</span>
                        {t.contact.title.after}
                    </h2>
                    <span className="relative">
                        <Envelope className="w-16 -rotate-6 rtl:rotate-6" />
                        <PaperPlane className="fly absolute -top-8 start-14 w-12 text-signal" />
                    </span>
                </div>
                <p className="mt-4 text-lg text-ink-muted">{t.contact.body}</p>
                <a href={`mailto:${SOCIAL_LINKS.EMAIL}`} className="ink-link mt-6 inline-block text-2xl font-bold md:text-3xl">
                    <bdi>{SOCIAL_LINKS.EMAIL}</bdi> <Out />
                </a>
                <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                    <li>
                        <a href={SOCIAL_LINKS.GITHUB} target="_blank" rel="noopener noreferrer" className="ink-link">
                            GitHub <Out />
                        </a>
                    </li>
                    <li>
                        <a href={SOCIAL_LINKS.LINKEDIN} target="_blank" rel="noopener noreferrer" className="ink-link">
                            LinkedIn <Out />
                        </a>
                    </li>
                    <li>
                        <a href="#top" className="ink-link">
                            {t.contact.top} <span aria-hidden>{'↑︎'}</span>
                        </a>
                    </li>
                </ul>
            </section>
        </>
    );
}

function Title({ value }: { value: Marked }) {
    return (
        <h2 className="display text-3xl md:text-4xl">
            {value.text}
            <span className="marker">{value.mark}</span>
            {value.after}
        </h2>
    );
}

/** Decorative doodle in a section margin. Desktop only, so it never crowds text. */
function Deco({ className, children }: { className?: string; children: React.ReactNode }) {
    return <div aria-hidden className={cn('draw-on-view pointer-events-none absolute hidden lg:block', className)}>{children}</div>;
}

function Out() {
    return (
        <span aria-hidden className="inline-block [font-variant-emoji:text] rtl:-scale-x-100">
            {'↗︎'}
        </span>
    );
}

function Fold({
    title,
    hint,
    large,
    children,
}: {
    title: string;
    hint?: React.ReactNode;
    large?: boolean;
    children: React.ReactNode;
}) {
    return (
        <details className="group mt-10 border-y border-rule-strong">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <span>
                    <span className={large ? 'display block text-2xl' : 'display block text-xl'}>{title}</span>
                    {hint && <span className="mt-1 block text-ink-muted">{hint}</span>}
                </span>
                <span aria-hidden className="text-3xl leading-none text-ink transition-transform duration-200 group-open:rotate-45">
                    +
                </span>
            </summary>
            <div className="pb-6">{children}</div>
        </details>
    );
}
