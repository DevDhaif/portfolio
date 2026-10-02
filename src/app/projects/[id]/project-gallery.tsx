'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ImagePreviewDialog } from '@/components/ImagePreviewDialog';
import { SketchFrame } from '@/components/sketch/sketch';

type GalleryImage = { url: string; alt: string };

export function ProjectGallery({ name, images }: { name: string; images: GalleryImage[] }) {
    const [open, setOpen] = useState<number | null>(null);
    if (images.length === 0) return null;
    const [main, ...rest] = images;

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(0)}
                className="relative mt-12 block w-full bg-paper-raised p-2"
                aria-label={`Open ${name} screenshot`}
            >
                <SketchFrame seed={`gallery-${name}`} />
                <span className="relative block aspect-video overflow-hidden bg-paper-sunken">
                    <Image src={main.url} alt={main.alt} fill priority sizes="(max-width: 1120px) 100vw, 1060px" className="object-cover object-top" />
                </span>
            </button>

            {rest.length > 0 && (
                <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
                    {rest.map((img, i) => (
                        <li key={img.url}>
                            <button
                                type="button"
                                onClick={() => setOpen(i + 1)}
                                className="relative block aspect-video w-full overflow-hidden rounded-md border border-rule bg-paper-sunken transition-transform hover:-rotate-1"
                                aria-label={img.alt || `${name} screenshot ${i + 2}`}
                            >
                                <Image src={img.url} alt={img.alt} fill sizes="(max-width: 768px) 50vw, 340px" className="object-cover object-top" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            <ImagePreviewDialog
                isOpen={open !== null}
                onClose={() => setOpen(null)}
                imageUrl={open !== null ? images[open].url : ''}
                altText={open !== null ? images[open].alt || name : name}
                onNext={() => setOpen((p) => (p !== null && p < images.length - 1 ? p + 1 : p))}
                onPrevious={() => setOpen((p) => (p !== null && p > 0 ? p - 1 : p))}
                hasNext={open !== null && open < images.length - 1}
                hasPrevious={open !== null && open > 0}
            />
        </>
    );
}
