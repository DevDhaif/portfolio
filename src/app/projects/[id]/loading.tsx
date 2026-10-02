export default function ProjectLoading() {
    return (
        <div className="container-dev py-12 md:py-16" aria-busy="true">
            <div className="h-4 w-20 animate-pulse rounded bg-rule" />
            <div className="mt-12 h-14 w-2/3 max-w-xl animate-pulse rounded bg-rule" />
            <div className="mt-8 h-5 w-full max-w-2xl animate-pulse rounded bg-rule" />
            <div className="mt-12 aspect-video w-full animate-pulse rounded bg-rule" />
        </div>
    );
}
