export default function BlogLoading() {
    return (
        <section className="container-dev py-14 md:py-20" aria-busy="true">
            <div className="h-12 w-48 animate-pulse rounded bg-rule" />
            <div className="mt-8 h-5 w-full max-w-xl animate-pulse rounded bg-rule" />
            <ul className="mt-12 max-w-3xl">
                {Array.from({ length: 4 }).map((_, i) => (
                    <li key={i} className="space-y-3 border-b border-rule py-7">
                        <div className="h-3 w-28 animate-pulse rounded bg-rule" />
                        <div className="h-6 w-3/4 animate-pulse rounded bg-rule" />
                        <div className="h-4 w-full animate-pulse rounded bg-rule" />
                    </li>
                ))}
            </ul>
        </section>
    );
}
