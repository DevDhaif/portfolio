import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { roughArrow, roughEllipse, roughRect, roughUnderline } from './rough';

type StrokeProps = {
    seed: string;
    className?: string;
    strokeWidth?: number;
    animate?: boolean;
    delay?: number;
};

function drawStyle(animate: boolean | undefined, delay: number | undefined): CSSProperties | undefined {
    return animate && delay !== undefined ? ({ '--draw-delay': `${delay}ms` } as CSSProperties) : undefined;
}

/** Hand-drawn border. The parent must be `relative`. */
export function SketchFrame({ seed, className, strokeWidth = 1.5, passes = 1 }: StrokeProps & { passes?: number }) {
    return (
        <svg
            aria-hidden
            className={cn('sketch-frame text-ink', className)}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
        >
            <path
                d={roughRect(seed, 0.5, passes)}
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
            />
        </svg>
    );
}

/** Wavy underline that sits under its children. */
export function Underlined({
    seed,
    children,
    className,
    lineClassName = 'text-signal',
    double,
    animate,
    delay,
}: StrokeProps & { children: ReactNode; lineClassName?: string; double?: boolean }) {
    return (
        <span className={cn('relative inline-block whitespace-nowrap', className)}>
            {children}
            <svg
                aria-hidden
                className={cn('pointer-events-none absolute -bottom-2 left-0 h-3 w-full overflow-visible', animate && 'draw-in', lineClassName)}
                style={drawStyle(animate, delay)}
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
                fill="none"
            >
                <path
                    d={roughUnderline(seed, double)}
                    stroke="currentColor"
                    strokeWidth={3}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                />
            </svg>
        </span>
    );
}

/** Loose pen loop drawn around its children. */
export function Circled({
    seed,
    children,
    className,
    lineClassName = 'text-signal',
    animate,
    delay,
}: StrokeProps & { children: ReactNode; lineClassName?: string }) {
    return (
        <span className={cn('relative inline-block', className)}>
            {children}
            <svg
                aria-hidden
                className={cn('pointer-events-none absolute -start-[5%] -top-[16%] h-[132%] w-[110%] overflow-visible', animate && 'draw-in', lineClassName)}
                style={drawStyle(animate, delay)}
                viewBox="0 0 200 80"
                preserveAspectRatio="none"
                fill="none"
            >
                <path
                    d={roughEllipse(seed)}
                    stroke="currentColor"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                />
            </svg>
        </span>
    );
}

/** Curved pen arrow, pointing down and to the end side. Flips in RTL. */
export function Arrow({ seed, className, strokeWidth = 2, animate, delay }: StrokeProps) {
    const { shaft, head } = roughArrow(seed);
    return (
        <svg
            aria-hidden
            className={cn('overflow-visible rtl:-scale-x-100', animate && 'draw-in', className)}
            style={drawStyle(animate, delay)}
            viewBox="0 0 120 80"
            fill="none"
        >
            <path d={shaft} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d={head} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

/** Short horizontal pen stroke used as a divider. */
export function Rule({ seed, className }: { seed: string; className?: string }) {
    return (
        <svg
            aria-hidden
            className={cn('h-3 w-full text-rule-strong', className)}
            viewBox="0 0 300 20"
            preserveAspectRatio="none"
            fill="none"
        >
            <path
                d={roughUnderline(seed)}
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
            />
        </svg>
    );
}
