import Link from 'next/link';
import { Circled } from '@/components/sketch/sketch';

export default function NotFound() {
    return (
        <section className="container-dev py-24 md:py-32">
            <p className="hand text-2xl text-ink-muted">Hmm.</p>
            <h1 className="display mt-4 text-5xl md:text-6xl">
                This page is <Circled seed="404" animate>not here</Circled>.
            </h1>
            <p className="mt-8 max-w-lg text-lg text-ink-muted">
                The link might be old, or the page moved. Start from the home page, or browse the writing.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/" className="btn-ink">
                    Go home
                </Link>
                <Link href="/blog" className="btn-paper">
                    Read the blog
                </Link>
            </div>
        </section>
    );
}
