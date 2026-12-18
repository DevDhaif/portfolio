import { generateHTML } from '@tiptap/html';
import type { JSONContent } from '@tiptap/core';
import { createEditorLowlight, getEditorExtensions } from '@/config/tiptap-extensions';
import { coverUrl } from './post';

const lowlight = createEditorLowlight();
const extensions = getEditorExtensions(lowlight, false);

const SAFE_HREF = /^(https?:|mailto:|\/(?!\/)|#)/i;
const SAFE_IMG = /^(https?:|data:image\/(png|jpe?g|gif|webp|avif);)/i;

/** Resolves storage paths and drops links or images with unsafe URLs. */
function sanitize(node: JSONContent): JSONContent | null {
    if (node.type === 'image') {
        const raw = String(node.attrs?.src ?? '');
        const src = /^(https?:|data:)/i.test(raw) ? raw : coverUrl(raw);
        if (!src || !SAFE_IMG.test(src)) return null;
        return { ...node, attrs: { ...node.attrs, src } };
    }

    const marks = node.marks?.filter(
        (m) => m.type !== 'link' || SAFE_HREF.test(String(m.attrs?.href ?? ''))
    );
    const content = node.content
        ?.map(sanitize)
        .filter((n): n is JSONContent => n !== null);

    return { ...node, ...(marks && { marks }), ...(content && { content }) };
}

type HastNode =
    | { type: 'text'; value: string }
    | { type: 'element'; properties?: { className?: string[] }; children: HastNode[] }
    | { type: 'root'; children: HastNode[] };

const escapeHtml = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function hastToHtml(node: HastNode): string {
    if (node.type === 'text') return escapeHtml(node.value);
    const inner = node.children.map(hastToHtml).join('');
    if (node.type === 'root') return inner;
    const cls = node.properties?.className?.join(' ');
    return cls ? `<span class="${escapeHtml(cls)}">${inner}</span>` : `<span>${inner}</span>`;
}

function decodeEntities(s: string): string {
    return s
        .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
        .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&nbsp;/g, '\u00a0')
        .replace(/&amp;/g, '&');
}

/** Matches the editor: highlight with the block's language, or auto-detect. */
function highlightCodeBlocks(html: string): string {
    return html.replace(
        /(<pre[^>]*>)<code(?: class="language-([\w+-]+)")?>([\s\S]*?)<\/code><\/pre>/g,
        (_match, pre: string, lang: string | undefined, escaped: string) => {
            const code = decodeEntities(escaped);
            const tree =
                lang && lowlight.registered(lang)
                    ? lowlight.highlight(lang, code)
                    : lowlight.highlightAuto(code);
            const cls = lang ? ` class="hljs language-${lang}"` : ' class="hljs"';
            return `${pre}<code${cls}>${hastToHtml(tree as HastNode)}</code></pre>`;
        }
    );
}

export function renderPostHtml(doc: JSONContent): string {
    const safe = sanitize(doc) ?? { type: 'doc', content: [] };
    return highlightCodeBlocks(generateHTML(safe, extensions));
}
