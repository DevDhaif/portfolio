import { COPY, type Lang } from './copy';

export function SiteFooter({ lang }: { lang: Lang }) {
    return (
        <footer className="container-dev pb-10 text-sm text-ink-faint">
            <bdi>© {new Date().getFullYear()}</bdi> {COPY[lang].footer.name}
        </footer>
    );
}
