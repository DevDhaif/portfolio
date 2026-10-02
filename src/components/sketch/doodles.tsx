import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { blob, roughBox, roughCircle, roughLine } from './rough';

export const pen = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
};

export function Svg({ viewBox, className, children }: { viewBox: string; className?: string; children: ReactNode }) {
    return (
        <svg aria-hidden viewBox={viewBox} className={cn('overflow-visible text-ink', className)}>
            {children}
        </svg>
    );
}

export function IconRequirements({ className }: { className?: string }) {
    return (
        <Svg viewBox="0 0 64 64" className={className}>
            <path d={blob('req', 34, 38, 24, 20)} className="fill-accent" />
            <path d={roughBox('req-board', 16, 12, 32, 44, 0.8)} {...pen} />
            <rect x="25" y="8" width="14" height="8" className="fill-paper-raised" />
            <path d={roughBox('req-clip', 25, 8, 14, 8, 0.4)} {...pen} />
            {[25, 36, 47].map((y) => (
                <g key={y}>
                    <path d={`M21 ${y} l3 3 l5 -6`} {...pen} strokeWidth={2} />
                    <path d={roughLine(`req-l${y}`, 32, y + 1, 43, y + 1, 0.4)} {...pen} strokeWidth={2} />
                </g>
            ))}
        </Svg>
    );
}

export function IconStory({ className }: { className?: string }) {
    return (
        <Svg viewBox="0 0 64 64" className={className}>
            <path d={blob('story', 30, 36, 26, 20)} className="fill-sky" />
            <g transform="rotate(-5 32 32)">
                <path d={roughBox('story-card', 8, 14, 48, 36, 0.8)} {...pen} />
                <path d={roughCircle('story-head', 21, 27, 5)} {...pen} strokeWidth={2} />
                <path d="M13 43 Q21 32 29 43" {...pen} strokeWidth={2} />
                <path d={roughLine('story-a', 34, 24, 49, 24, 0.4)} {...pen} strokeWidth={2} />
                <path d={roughLine('story-b', 34, 31, 47, 31, 0.4)} {...pen} strokeWidth={2} />
                <path d={roughLine('story-c', 34, 38, 50, 38, 0.4)} {...pen} strokeWidth={2} />
            </g>
        </Svg>
    );
}

export function IconSystem({ className }: { className?: string }) {
    return (
        <Svg viewBox="0 0 64 64" className={className}>
            <path d={blob('sys', 32, 38, 26, 20)} className="fill-accent" />
            <path d={roughCircle('sys-top', 19, 18, 10, 4)} {...pen} strokeWidth={2} />
            <path d={roughLine('sys-l', 9, 18, 9, 46, 0.4)} {...pen} strokeWidth={2} />
            <path d={roughLine('sys-r', 29, 18, 29, 46, 0.4)} {...pen} strokeWidth={2} />
            <path d="M9 32 Q19 37 29 32" {...pen} strokeWidth={2} />
            <path d="M9 46 Q19 51 29 46" {...pen} strokeWidth={2} />
            <path d={roughBox('sys-win', 38, 22, 20, 18, 0.5)} {...pen} strokeWidth={2} />
            <path d={roughLine('sys-bar', 38, 27, 58, 27, 0.3)} {...pen} strokeWidth={2} />
            <path d={roughLine('sys-link', 30, 38, 37, 34, 0.3)} {...pen} strokeWidth={2} />
            <path d="M33 33 L37 34 L35 38" {...pen} strokeWidth={2} />
        </Svg>
    );
}

export function IconAI({ className }: { className?: string }) {
    return (
        <Svg viewBox="0 0 64 64" className={className}>
            <path d={blob('ai', 30, 36, 24, 21)} className="fill-sky" />
            <path d="M28 12 Q30 31 49 33 Q30 35 28 54 Q26 35 7 33 Q26 31 28 12 Z" {...pen} className="fill-paper-raised" />
            <path d="M49 6 Q50 12 56 13 Q50 14 49 20 Q48 14 42 13 Q48 12 49 6 Z" {...pen} strokeWidth={1.8} className="fill-accent" />
        </Svg>
    );
}

export function Laptop({ className }: { className?: string }) {
    return (
        <Svg viewBox="0 0 120 80" className={className}>
            <rect x="25" y="10" width="70" height="46" className="fill-paper-raised" />
            <path d={roughBox('lap-screen', 25, 10, 70, 46, 0.8)} {...pen} />
            <path d={roughLine('lap-a', 22, 56, 98, 56, 0.5)} {...pen} />
            <path d={roughLine('lap-b', 98, 56, 106, 66, 0.4)} {...pen} />
            <path d={roughLine('lap-c', 106, 66, 14, 66, 0.5)} {...pen} />
            <path d={roughLine('lap-d', 14, 66, 22, 56, 0.4)} {...pen} />
            <text x="60" y="39" textAnchor="middle" className="fill-ink font-mono" style={{ fontSize: 15 }}>
                {'</>'}
            </text>
            <path d={roughLine('lap-m1', 102, 12, 108, 4, 0.3)} {...pen} strokeWidth={1.8} />
            <path d={roughLine('lap-m2', 106, 20, 114, 18, 0.3)} {...pen} strokeWidth={1.8} />
        </Svg>
    );
}

export function Envelope({ className }: { className?: string }) {
    return (
        <Svg viewBox="0 0 80 56" className={className}>
            <path d={roughBox('env', 6, 8, 64, 40, 0.8)} {...pen} />
            <path d="M7 9 L38 32 L69 9" {...pen} />
        </Svg>
    );
}

export function Coins({ className }: { className?: string }) {
    return (
        <Svg viewBox="0 0 120 90" className={className}>
            <path d={blob('coins', 58, 52, 50, 32)} className="fill-accent" />
            {[64, 56, 48].map((y, i) => (
                <g key={y}>
                    <path d={`M18 ${y} Q35 ${y + 8} 52 ${y}`} {...pen} />
                    <path d={roughCircle(`coin-${i}`, 35, y - 4, 17, 6)} {...pen} />
                </g>
            ))}
            <path d={roughLine('coin-l', 18, 60, 18, 44, 0.3)} {...pen} />
            <path d={roughLine('coin-r', 52, 60, 52, 44, 0.3)} {...pen} />
            <path d="M64 70 L78 54 L88 62 L106 34" {...pen} className="wiggle text-signal" />
            <path d="M97 33 L106 34 L106 43" {...pen} className="text-signal" />
        </Svg>
    );
}

export function House({ className }: { className?: string }) {
    return (
        <Svg viewBox="0 0 120 90" className={className}>
            <path d={blob('house-bg', 60, 52, 50, 32)} className="fill-sky" />
            <path d="M28 44 L60 16 L92 44" {...pen} />
            <path d={roughBox('house-body', 34, 44, 52, 36, 0.6)} {...pen} />
            <path d={roughBox('house-door', 54, 58, 13, 22, 0.3)} {...pen} />
            <path d={roughBox('house-win', 40, 52, 10, 10, 0.3)} {...pen} strokeWidth={1.8} />
            <path d={roughLine('house-chim', 78, 30, 78, 18, 0.3)} {...pen} />
            <g className="wiggle" style={{ transformBox: 'fill-box', transformOrigin: '20% 50%' }}>
                <path d={roughCircle('key', 100, 66, 6)} {...pen} strokeWidth={2} className="text-signal" />
                <path d="M106 66 L116 66 M112 66 L112 71 M115 66 L115 70" {...pen} strokeWidth={2} className="text-signal" />
            </g>
        </Svg>
    );
}

export function Star({ className }: { className?: string }) {
    return (
        <Svg viewBox="0 0 40 40" className={className}>
            <path d="M20 4 L24 15 L36 15 L26 22 L30 34 L20 27 L10 34 L14 22 L4 15 L16 15 Z" {...pen} strokeWidth={2} className="fill-accent" />
        </Svg>
    );
}

export function Squiggle({ className }: { className?: string }) {
    return (
        <Svg viewBox="0 0 120 30" className={className}>
            <path d="M4 18 C14 4 22 4 26 16 S38 28 44 16 S58 4 64 16 S78 28 84 16 S98 4 104 16 S112 24 116 14" {...pen} />
        </Svg>
    );
}

export function Spiral({ className }: { className?: string }) {
    return (
        <Svg viewBox="0 0 60 60" className={className}>
            <path d="M30 30 C30 26 36 26 36 31 C36 37 27 38 25 31 C23 23 34 19 40 26 C47 34 39 46 29 45 C17 44 13 30 20 21 C28 11 46 14 50 27" {...pen} />
        </Svg>
    );
}

export function Dots({ className }: { className?: string }) {
    const dots: [number, number, number][] = [
        [8, 10, 2.5], [22, 6, 2], [34, 14, 3], [14, 24, 2], [28, 28, 2.5], [42, 30, 2],
    ];
    return (
        <Svg viewBox="0 0 50 40" className={className}>
            {dots.map(([x, y, r], i) => (
                <path key={i} d={roughCircle(`dot-c-${i}`, x, y, r)} {...pen} strokeWidth={1.8} className={i % 2 ? 'fill-sky' : 'fill-accent'} />
            ))}
        </Svg>
    );
}

export function PaperPlane({ className }: { className?: string }) {
    return (
        <Svg viewBox="0 0 90 60" className={className}>
            <path d="M6 30 L84 6 L60 54 L42 36 Z" {...pen} className="fill-paper-raised" />
            <path d="M84 6 L42 36 L44 50 L52 41" {...pen} />
        </Svg>
    );
}

/** Wavy vertical line for timelines. Stretches to its box. */
export function TimelineLine({ className }: { className?: string }) {
    return (
        <svg aria-hidden viewBox="0 0 20 300" preserveAspectRatio="none" className={cn('overflow-visible text-rule-strong', className)}>
            <path d="M10 0 C6 60 14 120 9 180 S12 260 10 300" {...pen} vectorEffect="non-scaling-stroke" />
        </svg>
    );
}

export function Ring({ seed, className }: { seed: string; className?: string }) {
    return (
        <Svg viewBox="0 0 24 24" className={className}>
            <path d={roughCircle(seed, 12, 12, 7)} {...pen} className="fill-paper" />
        </Svg>
    );
}

export function IconPlan({ className }: { className?: string }) {
    return (
        <Svg viewBox="0 0 64 64" className={className}>
            <path d={blob('plan', 32, 36, 26, 20)} className="fill-sky" />
            <path d={roughBox('plan-board', 8, 12, 48, 40, 0.8)} {...pen} />
            <path d={roughLine('plan-c1', 24, 12, 24, 52, 0.4)} {...pen} strokeWidth={1.6} />
            <path d={roughLine('plan-c2', 40, 12, 40, 52, 0.4)} {...pen} strokeWidth={1.6} />
            <rect x="11" y="18" width="10" height="7" className="fill-accent" />
            <rect x="11" y="29" width="10" height="7" className="fill-accent" />
            <rect x="27" y="18" width="10" height="7" className="fill-accent" />
            <rect x="43" y="18" width="10" height="7" className="fill-paper-raised" />
            <path d="M45 21 l2 2 l4 -4" {...pen} strokeWidth={1.8} className="text-signal" />
        </Svg>
    );
}

export function Rocket({ className }: { className?: string }) {
    return (
        <Svg viewBox="0 0 120 90" className={className}>
            <path d={blob('rocket-bg', 58, 52, 50, 32)} className="fill-sky" />
            <g className="wiggle" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                <path d="M60 10 C74 22 76 44 70 62 L50 62 C44 44 46 22 60 10 Z" {...pen} className="fill-paper-raised" />
                <path d={roughCircle('rocket-win', 60, 34, 6)} {...pen} strokeWidth={2} className="fill-accent" />
                <path d="M50 50 L40 66 L50 62" {...pen} />
                <path d="M70 50 L80 66 L70 62" {...pen} />
                <path d="M54 66 Q60 80 66 66" {...pen} className="fill-accent text-signal" />
            </g>
            <path d={roughLine('rocket-s1', 22, 30, 32, 30, 0.3)} {...pen} strokeWidth={1.8} />
            <path d={roughLine('rocket-s2', 88, 22, 98, 22, 0.3)} {...pen} strokeWidth={1.8} />
            <path d={roughLine('rocket-s3', 93, 17, 93, 27, 0.3)} {...pen} strokeWidth={1.8} />
        </Svg>
    );
}
