import { fontFamily } from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
const config = {
    darkMode: ["class"],
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        container: {
            center: true,
            padding: "1.5rem",
            screens: {
                "2xl": "1440px",
            },
        },
        extend: {
            colors: {
                // Light paper, pencil ink, one ballpoint blue, one highlighter yellow.
                paper: {
                    DEFAULT: "#FCFCFA",
                    raised: "#FFFFFF",
                    sunken: "#F2F3F5",
                    panel: "#F7F8F9",
                },
                ink: {
                    DEFAULT: "#1D2741",
                    muted: "#525C70",
                    faint: "#868D9C",
                    inverse: "#FCFCFA",
                },
                rule: {
                    DEFAULT: "#E3E5EA",
                    strong: "#C5CAD4",
                },
                signal: {
                    DEFAULT: "#2B4FC2",
                    soft: "#6C84D6",
                    glow: "rgba(43, 79, 194, 0.15)",
                },
                accent: {
                    DEFAULT: "#FFE58F",
                    ink: "#1D2741",
                },
                sky: "#D9E8FA",
                danger: "#B8321F",

                background: {
                    DEFAULT: "#FCFCFA",
                    secondary: "#FFFFFF",
                },
                text: {
                    primary: "#1D2741",
                    secondary: "#525C70",
                    accent: "#2B4FC2",
                },
                border: {
                    DEFAULT: "#E3E5EA",
                    hover: "#C5CAD4",
                },
                card: {
                    DEFAULT: "#FFFFFF",
                    hover: "#F7F8F9",
                    foreground: "#1D2741",
                },

                // shadcn primitive aliases
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                foreground: "hsl(var(--foreground))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
            },
            fontFamily: {
                sans: ["var(--font-body)", "var(--font-ar)", ...fontFamily.sans],
                mono: ["var(--font-jetbrains-mono)", ...fontFamily.mono],
                display: ["var(--font-display)", "var(--font-ar-hand)", "var(--font-body)", ...fontFamily.sans],
            },
            letterSpacing: {
                tightest: "-0.05em",
                tighter: "-0.035em",
            },
            boxShadow: {
                "signal": "0 0 0 3px rgba(43, 79, 194, 0.18)",
                "card": "0 1px 2px rgba(36, 33, 29, 0.06)",
                "card-hover": "0 6px 18px -8px rgba(36, 33, 29, 0.25)",
            },
            keyframes: {
                "accordion-down": {
                    from: { height: "0" },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: "0" },
                },
                "scroll-x": {
                    from: { transform: "translateX(0)" },
                    to: { transform: "translateX(-50%)" },
                },
                "blink": {
                    "0%, 49%": { opacity: "1" },
                    "50%, 100%": { opacity: "0" },
                },
                "pulse-signal": {
                    "0%, 100%": { boxShadow: "0 0 0 0 rgba(43, 79, 194, 0.45)" },
                    "50%": { boxShadow: "0 0 0 6px rgba(43, 79, 194, 0)" },
                },
            },
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
                "scroll-x": "scroll-x 40s linear infinite",
                "blink": "blink 1.1s steps(1) infinite",
                "pulse-signal": "pulse-signal 2.4s ease-in-out infinite",
            },
        },
    },
    plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
};

export default config;
