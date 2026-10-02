'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { blob, roughBox, roughCircle, roughLine } from './rough';
import { pen } from './doodles';

const SCENES = 3;

function Scene({ index }: { index: number }) {
    if (index === 1) {
        return (
            <g>
                <path d={roughLine('ax-y', 98, 112, 98, 172, 0.4)} {...pen} strokeWidth={2} />
                <path d={roughLine('ax-x', 98, 172, 168, 172, 0.4)} {...pen} strokeWidth={2} />
                <path d="M104 162 L120 150 L134 156 L150 132 L164 120" {...pen} className="text-signal" strokeWidth={2.4} />
                <path d="M156 119 L164 120 L162 128" {...pen} className="text-signal" strokeWidth={2.4} />
                <path d={roughCircle('coin', 116, 124, 7)} {...pen} strokeWidth={1.8} />
                <path d="M116 120 L116 128" {...pen} strokeWidth={1.6} />
            </g>
        );
    }
    if (index === 2) {
        return (
            <g>
                <path d="M104 140 L132 116 L160 140" {...pen} strokeWidth={2.2} />
                <path d={roughBox('house', 110, 140, 44, 32, 0.5)} {...pen} strokeWidth={2} />
                <path d={roughBox('door', 126, 152, 12, 20, 0.3)} {...pen} strokeWidth={1.8} />
                <path d={roughBox('win-h', 142, 146, 8, 8, 0.2)} {...pen} strokeWidth={1.6} />
                <path d={roughLine('chim', 148, 128, 148, 118, 0.3)} {...pen} strokeWidth={2} />
            </g>
        );
    }
    return (
        <g>
            <path d="M96 170 L117 140 L132 157 L145 145 L169 171" {...pen} strokeWidth={2} />
            <path d={roughCircle('sun', 154, 124, 7)} {...pen} strokeWidth={2} />
        </g>
    );
}

/** Browser window and phone showing the same changing sketch. Click to change it. */
export function HeroArt({ note, label, className }: { note: string; label: string; className?: string }) {
    const [scene, setScene] = useState(0);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const id = window.setInterval(() => setScene((s) => (s + 1) % SCENES), 3800);
        return () => window.clearInterval(id);
    }, [scene]);

    return (
        <button
            type="button"
            onClick={() => setScene((s) => (s + 1) % SCENES)}
            aria-label={label}
            className={cn('group block cursor-pointer rounded-3xl', className)}
        >
            <svg aria-hidden viewBox="0 0 380 280" className="w-full overflow-visible text-ink">
                <path d={blob('wash-a', 175, 150, 165, 108)} className="breathe fill-sky" />
                <path d={blob('wash-b', 110, 205, 85, 55)} className="fill-sky" opacity={0.7} />

                <g className="transition-transform duration-300 group-hover:-translate-y-1">
                    <rect x="70" y="60" width="230" height="160" className="fill-paper-raised" />
                    <path d={roughBox('win', 70, 60, 230, 160, 1.2)} {...pen} />
                    <path d={roughLine('bar', 70, 88, 300, 88)} {...pen} />
                    {[88, 101, 114].map((x, i) => (
                        <path
                            key={x}
                            d={roughCircle(`dot-${x}`, x, 74, 3.8)}
                            {...pen}
                            strokeWidth={1.8}
                            className={i === scene ? 'fill-accent' : undefined}
                        />
                    ))}

                    <path d={roughBox('img', 90, 106, 85, 72)} {...pen} />
                    <g key={scene} className="draw-in" style={{ ['--draw-delay' as string]: '0ms' }}>
                        <Scene index={scene} />
                    </g>

                    <path d={roughLine('t1', 194, 112, 282, 112)} {...pen} />
                    <path d={roughLine('t2', 194, 128, 270, 128)} {...pen} />
                    <path d={roughLine('t3', 194, 144, 278, 144)} {...pen} />
                    <rect x="194" y="162" width="54" height="22" className="fill-accent transition-colors group-hover:fill-sky" />
                    <path d={roughBox('btn', 194, 162, 54, 22)} {...pen} />
                </g>

                <g className="float-a">
                    <rect x="262" y="138" width="60" height="104" rx="6" className="fill-paper-raised" />
                    <path d={roughBox('phone', 262, 138, 60, 104, 0.6)} {...pen} />
                    <path d={roughLine('notch', 282, 147, 302, 147, 0.2)} {...pen} strokeWidth={2.4} />
                    <path d={roughBox('phone-img', 270, 156, 44, 38, 0.3)} {...pen} strokeWidth={1.6} />
                    <g key={`m${scene}`} className="draw-in" style={{ ['--draw-delay' as string]: '150ms' }} transform="translate(270 156) scale(0.5) translate(-92 -106)">
                        <Scene index={scene} />
                    </g>
                    <path d={roughLine('ph-t1', 270, 204, 312, 204, 0.3)} {...pen} strokeWidth={1.6} />
                    <path d={roughLine('ph-t2', 270, 213, 302, 213, 0.3)} {...pen} strokeWidth={1.6} />
                    <rect x="270" y="221" width="26" height="10" className="fill-accent" />
                    <path d={roughBox('ph-btn', 270, 221, 26, 10, 0.2)} {...pen} strokeWidth={1.6} />
                </g>

                <g className="float-a">
                    <path d={roughLine('s1', 48, 52, 58, 60, 0.5)} {...pen} />
                    <path d={roughLine('s2', 44, 68, 56, 69, 0.5)} {...pen} />
                    <path d={roughLine('s3', 58, 38, 63, 50, 0.5)} {...pen} />
                </g>

                <text x="292" y="26" textAnchor="middle" transform="rotate(-6 292 26)" className="hand fill-ink" style={{ fontSize: 17 }}>
                    {note}
                </text>
                <path d="M318 36 C326 50 318 62 300 66" {...pen} strokeWidth={1.8} />
                <path d="M306 58 L300 66 L310 69" {...pen} strokeWidth={1.8} />
            </svg>
        </button>
    );
}
