import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { createPublicClient } from '@/utils/supabase/public';
import type { Project } from '@/types';
import { ProjectJsonLd } from '@/components/JsonLd/schemas';
import { Underlined } from '@/components/sketch/sketch';
import { ProjectGallery } from './project-gallery';

export const revalidate = 60;

const getProject = cache(async (id: string): Promise<Project | null> => {
    const supabase = createPublicClient();
    const { data } = await supabase
        .from('projects')
        .select('*, project_images (*)')
        .eq('id', id)
        .maybeSingle();

    if (!data) return null;

    const publicUrl = (path: string) =>
        supabase.storage.from('projects-images').getPublicUrl(path).data.publicUrl;

    return {
        id: data.id,
        name: data.name,
        description: data.description,
        longDescription: data.long_description,
        mainImage: data.main_image ? publicUrl(data.main_image) : '',
        images: (data.project_images ?? []).map((img: { id: string; url: string; alt: string; project_id: string }) => ({
            id: img.id,
            url: publicUrl(img.url),
            alt: img.alt ?? '',
            projectId: img.project_id,
        })),
        skills: data.skills ?? [],
        githubUrl: data.github_url,
        liveUrl: data.live_url,
        highlights: data.highlights ?? [],
        createdAt: data.created_at,
        updatedAt: data.updated_at,
    };
});

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const project = await getProject(id);
    if (!project) return { title: 'Project not found' };
    return {
        title: project.name,
        description: project.description,
        alternates: { canonical: `/projects/${project.id}` },
        openGraph: project.mainImage ? { images: [project.mainImage] } : undefined,
    };
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = await getProject(id);
    if (!project) notFound();

    const images = [
        ...(project.mainImage ? [{ url: project.mainImage, alt: project.name }] : []),
        ...(project.images ?? []).map((img) => ({ url: img.url, alt: img.alt })),
    ];
    const year = project.createdAt ? new Date(project.createdAt).getFullYear() : null;

    return (
        <article className="container-dev py-12 md:py-16">
            <ProjectJsonLd project={project} />

            <Link href="/#work" className="ink-link font-bold">
                All work
            </Link>

            <header className="mt-10 max-w-3xl">
                {year && <p className="hand text-xl text-signal">{year}</p>}
                <h1 className="ltr:text-left rtl:text-right display mt-2 text-5xl leading-tight md:text-6xl" dir="auto">
                    <Underlined seed={`project-${project.id}`} animate>
                        {project.name}
                    </Underlined>
                </h1>
                <p className="ltr:text-left rtl:text-right mt-8 text-xl leading-relaxed text-ink-muted" dir="auto">
                    {project.longDescription || project.description}
                </p>
                {(project.liveUrl || project.githubUrl) && (
                    <div className="mt-8 flex flex-wrap gap-4">
                        {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-ink">
                                Visit the site
                            </a>
                        )}
                        {project.githubUrl && (
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-paper">
                                Read the code
                            </a>
                        )}
                    </div>
                )}
            </header>

            <ProjectGallery name={project.name} images={images} />

            <div className="mt-16 grid gap-12 md:grid-cols-[1.6fr_1fr]">
                {project.highlights.length > 0 && (
                    <section>
                        <h2 className="display text-3xl">What went into it</h2>
                        <ul className="mt-6 space-y-3 ps-5">
                            {project.highlights.map((h) => (
                                <li key={h} className="ltr:text-left rtl:text-right list-[circle] text-lg leading-relaxed marker:text-signal" dir="auto">
                                    {h}
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
                {project.skills.length > 0 && (
                    <section>
                        <h2 className="hand text-2xl text-ink-muted">Built with</h2>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {project.skills.map((s) => (
                                <li key={s} className="tag">
                                    {s}
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </article>
    );
}
