'use client';

import { usePathname } from 'next/navigation';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';
import { SketchReveal } from '@/components/sketch/reveal';

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname() ?? '/';

    const isBareLayout =
        pathname.startsWith('/admin') ||
        pathname.startsWith('/login') ||
        pathname.startsWith('/auth') ||
        pathname.startsWith('/private');

    if (isBareLayout) {
        return <>{children}</>;
    }

    const lang = pathname === '/ar' || pathname.startsWith('/ar/') ? 'ar' : 'en';

    return (
        <div id="top" lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} className="flex min-h-screen flex-col text-[1.0625rem] leading-relaxed">
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:bg-paper-raised focus:px-4 focus:py-2"
            >
                {lang === 'ar' ? 'انتقل إلى المحتوى' : 'Skip to content'}
            </a>
            <SketchReveal />
            <SiteHeader lang={lang} />
            <main id="main" className="flex-1">
                {children}
            </main>
            <SiteFooter lang={lang} />
        </div>
    );
}
