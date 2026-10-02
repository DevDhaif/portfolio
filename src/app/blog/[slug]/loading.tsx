export default function BlogPostLoading() {
    return (
        <div className="page-narrow py-12 md:py-16" aria-busy="true">
            <div className="h-4 w-24 animate-pulse rounded bg-rule" />
            <div className="mt-12 h-4 w-40 animate-pulse rounded bg-rule" />
            <div className="mt-4 h-10 w-full animate-pulse rounded bg-rule" />
            <div className="mt-3 h-10 w-2/3 animate-pulse rounded bg-rule" />
            <div className="mt-10 aspect-video w-full animate-pulse rounded bg-rule" />
            <div className="mt-10 space-y-4">
                {[100, 94, 88, 97, 70].map((w) => (
                    <div key={w} className="h-4 animate-pulse rounded bg-rule" style={{ width: `${w}%` }} />
                ))}
            </div>
        </div>
    );
}
