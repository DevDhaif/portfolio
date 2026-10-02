type Point = [number, number];

function hash(seed: string): number {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
        h ^= seed.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}

export function rng(seed: string) {
    let a = hash(seed);
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

function jitter(rand: () => number, amount: number) {
    return (rand() - 0.5) * 2 * amount;
}

function line(rand: () => number, from: Point, to: Point, amount: number, overshoot: number) {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const sx = from[0] - ux * overshoot * rand() + jitter(rand, amount);
    const sy = from[1] - uy * overshoot * rand() + jitter(rand, amount);
    const ex = to[0] + ux * overshoot * rand() + jitter(rand, amount);
    const ey = to[1] + uy * overshoot * rand() + jitter(rand, amount);
    const t = 0.35 + rand() * 0.3;
    const cx = from[0] + dx * t + jitter(rand, amount * 1.4);
    const cy = from[1] + dy * t + jitter(rand, amount * 1.4);
    return `M${r1(sx)} ${r1(sy)}Q${r1(cx)} ${r1(cy)} ${r1(ex)} ${r1(ey)}`;
}

/** Rectangle in a 0..100 box, drawn as four loose strokes. */
export function roughRect(seed: string, amount = 0.6, passes = 1): string {
    const rand = rng(seed);
    const corners: Point[] = [
        [1, 1],
        [99, 1],
        [99, 99],
        [1, 99],
    ];
    const parts: string[] = [];
    for (let p = 0; p < passes; p++) {
        for (let i = 0; i < 4; i++) {
            parts.push(line(rand, corners[i], corners[(i + 1) % 4], amount, 1.6));
        }
    }
    return parts.join('');
}

/** Smooth path through points (Catmull-Rom to cubic Bezier). */
function smooth(points: Point[]): string {
    let d = `M${r1(points[0][0])} ${r1(points[0][1])}`;
    for (let i = 0; i < points.length - 1; i++) {
        const p0 = points[i - 1] ?? points[i];
        const p1 = points[i];
        const p2 = points[i + 1];
        const p3 = points[i + 2] ?? p2;
        const c1: Point = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
        const c2: Point = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
        d += `C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
    }
    return d;
}

/** Loose loop around a word, in a 0..200 x 0..80 box. Overlaps where it starts. */
export function roughEllipse(seed: string): string {
    const rand = rng(seed);
    const start = -Math.PI * (0.6 + rand() * 0.3);
    const sweep = Math.PI * 2 * (1.08 + rand() * 0.08);
    const steps = 14;
    const pts: Point[] = [];
    for (let i = 0; i <= steps; i++) {
        const a = start + (sweep * i) / steps;
        const grow = 1 + (i / steps) * 0.06;
        const rx = (96 + jitter(rand, 3)) * grow;
        const ry = (36 + jitter(rand, 2)) * grow;
        pts.push([100 + Math.cos(a) * rx, 40 + Math.sin(a) * ry]);
    }
    return smooth(pts);
}

/** Underline in a 0..300 x 0..20 box. `double` adds a return stroke. */
export function roughUnderline(seed: string, double = false): string {
    const rand = rng(seed);
    const y = 9 + jitter(rand, 2);
    let d = `M${r1(2 + rand() * 4)} ${r1(y + jitter(rand, 2))}C${r1(70 + jitter(rand, 20))} ${r1(y - 4 + jitter(rand, 2))} ${r1(190 + jitter(rand, 20))} ${r1(y + 4 + jitter(rand, 2))} ${r1(296 - rand() * 4)} ${r1(y + jitter(rand, 2))}`;
    if (double) {
        const y2 = y + 5;
        d += `M${r1(285 - rand() * 10)} ${r1(y2)}Q${r1(150 + jitter(rand, 30))} ${r1(y2 + 3 + jitter(rand, 2))} ${r1(30 + rand() * 20)} ${r1(y2 + jitter(rand, 2))}`;
    }
    return d;
}

/** Curved arrow in a 0..120 x 0..80 box, from top-left to bottom-right. */
export function roughArrow(seed: string): { shaft: string; head: string } {
    const rand = rng(seed);
    const start: Point = [6 + jitter(rand, 3), 10 + jitter(rand, 4)];
    const end: Point = [108 + jitter(rand, 3), 66 + jitter(rand, 4)];
    const c1: Point = [30 + jitter(rand, 10), 70 + jitter(rand, 8)];
    const c2: Point = [70 + jitter(rand, 10), 30 + jitter(rand, 8)];
    const shaft = `M${r1(start[0])} ${r1(start[1])}C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(end[0])} ${r1(end[1])}`;
    const ang = Math.atan2(end[1] - c2[1], end[0] - c2[0]);
    const len = 12 + rand() * 4;
    const spread = 0.5 + rand() * 0.15;
    const a: Point = [end[0] - Math.cos(ang - spread) * len, end[1] - Math.sin(ang - spread) * len];
    const b: Point = [end[0] - Math.cos(ang + spread) * len, end[1] - Math.sin(ang + spread) * len];
    const head = `M${r1(a[0])} ${r1(a[1])}L${r1(end[0])} ${r1(end[1])}L${r1(b[0])} ${r1(b[1])}`;
    return { shaft, head };
}

/** Loose stroke between two absolute points. */
export function roughLine(seed: string, x1: number, y1: number, x2: number, y2: number, amount = 1): string {
    return line(rng(seed), [x1, y1], [x2, y2], amount, 2);
}

/** Loose rectangle at absolute coordinates. */
export function roughBox(seed: string, x: number, y: number, w: number, h: number, amount = 1): string {
    const rand = rng(seed);
    const c: Point[] = [
        [x, y],
        [x + w, y],
        [x + w, y + h],
        [x, y + h],
    ];
    return c.map((p, i) => line(rand, p, c[(i + 1) % 4], amount, 2.5)).join('');
}

/** Loose ellipse at absolute coordinates; slightly overlaps where it closes. */
export function roughCircle(seed: string, cx: number, cy: number, rx: number, ry = rx): string {
    const rand = rng(seed);
    const start = rand() * Math.PI * 2;
    const steps = 12;
    const pts: Point[] = [];
    for (let i = 0; i <= steps; i++) {
        const a = start + (Math.PI * 2 * 1.06 * i) / steps;
        const k = 1 + jitter(rand, 0.05);
        pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
    }
    return smooth(pts);
}

/** Closed soft blob for watercolor washes. */
export function blob(seed: string, cx: number, cy: number, rx: number, ry: number): string {
    const rand = rng(seed);
    const steps = 10;
    const pts: Point[] = [];
    for (let i = 0; i < steps; i++) {
        const a = (Math.PI * 2 * i) / steps;
        const k = 0.82 + rand() * 0.3;
        pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
    }
    return smooth([...pts, pts[0]]) + 'Z';
}
