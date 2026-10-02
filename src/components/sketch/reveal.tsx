'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Marks `[data-sketch]` blocks as visible when they scroll into view. */
export function SketchReveal() {
    const pathname = usePathname();

    useEffect(() => {
        if (!('IntersectionObserver' in window)) return;
        const root = document.documentElement;
        const show = (el: Element) => {
            el.setAttribute('data-visible', '');
            observer.unobserve(el);
        };
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && show(e.target)),
            { threshold: 0.15 }
        );
        const targets = document.querySelectorAll('[data-sketch]:not([data-visible])');
        targets.forEach((el) => observer.observe(el));

        // Short sections near the page end can never reach the threshold.
        const onScroll = () => {
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
                targets.forEach(show);
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        root.classList.add('reveal-ready');
        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', onScroll);
        };
    }, [pathname]);

    return null;
}
