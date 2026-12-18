'use client';

import { useEffect, useRef } from 'react';

const COPY_ICON = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-200"><path stroke-linecap="round" stroke-linejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" /></svg>`;
const DONE_ICON = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-green-300"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>`;
const FAIL_ICON = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-red-300"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>`;

/** Adds a copy button to each server-rendered code block inside it. */
export function CodeCopyEnhancer({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const root = ref.current;
        if (!root) return;
        const timers: number[] = [];

        root.querySelectorAll<HTMLPreElement>('pre:not([data-copy-added])').forEach((pre) => {
            const wrapper = document.createElement('div');
            wrapper.className = 'relative group';
            pre.parentNode?.insertBefore(wrapper, pre);
            wrapper.appendChild(pre);

            const button = document.createElement('button');
            button.type = 'button';
            button.className =
                'absolute right-3 top-3 p-2.5 rounded-lg bg-slate-700 hover:bg-slate-600 opacity-0 group-hover:opacity-100 transition-all duration-200 size-8 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg';
            button.setAttribute('aria-label', 'Copy code');
            button.title = 'Copy code';
            button.innerHTML = COPY_ICON;

            button.onclick = async () => {
                try {
                    await navigator.clipboard.writeText(pre.querySelector('code')?.textContent ?? '');
                    button.innerHTML = DONE_ICON;
                    const toast = document.createElement('div');
                    toast.textContent = 'Copied!';
                    toast.setAttribute('role', 'status');
                    toast.className =
                        'absolute top-14 right-3 bg-green-600 text-white px-3 py-2 rounded-lg text-sm font-semibold shadow-xl animate-fade-in';
                    wrapper.appendChild(toast);
                    timers.push(window.setTimeout(() => toast.remove(), 1700));
                } catch {
                    button.innerHTML = FAIL_ICON;
                }
                timers.push(window.setTimeout(() => (button.innerHTML = COPY_ICON), 2000));
            };

            wrapper.appendChild(button);
            pre.setAttribute('data-copy-added', 'true');
        });

        return () => timers.forEach(clearTimeout);
    }, [children]);

    return <div ref={ref}>{children}</div>;
}
