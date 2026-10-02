import Link from 'next/link';
import { COPY, homeHref, type Lang } from './copy';

export function SiteHeader({ lang }: { lang: Lang }) {
    const t = COPY[lang];
    const home = homeHref(lang);
    const links = [
        { href: `${home}#work`, label: t.nav.work },
        { href: `${home}#about`, label: t.nav.about },
        { href: '/blog', label: t.nav.writing },
        { href: `${home}#contact`, label: t.nav.contact },
    ];

    return (
        <header className="container-dev flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pt-6">
            <Link href={home} className="display text-3xl" lang="en" dir="ltr">
                {t.logo}
            </Link>
            <nav aria-label={lang === 'ar' ? 'القائمة الرئيسية' : 'Main'}>
                <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    {links.map((l) => (
                        <li key={l.href}>
                            <Link href={l.href} className="text-ink-muted transition-colors hover:text-ink">
                                {l.label}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <Link
                            href={t.langSwitch.href}
                            hrefLang={lang === 'ar' ? 'en' : 'ar'}
                            lang={lang === 'ar' ? 'en' : 'ar'}
                            aria-label={t.langSwitch.aria}
                            className="font-bold text-ink hover:text-signal"
                        >
                            {t.langSwitch.label}
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
