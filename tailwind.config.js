/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./lib/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                // Core Codiora Tech Design System
                forest: {
                    DEFAULT: '#17221B',
                    deep: '#101914',
                    muted: '#223228',
                    soft: '#2D4135',
                },
                lime: {
                    brand: '#B8E986',
                    hover: '#A6DF6E',
                    soft: '#EEF7E4',
                    border: '#D5E9C2',
                },
                sage: {
                    DEFAULT: '#4E6355',
                    light: '#DCE5DC',
                    subtle: '#EFF3EC',
                    hero: '#6E8272',
                },
                canvas: '#F8F9F6',
                surface: '#FFFFFF',
                'surface-muted': '#F2F4EF',
                ink: {
                    DEFAULT: '#17221B',
                    secondary: '#556159',
                    muted: '#68736B',
                },
                line: '#E5EAE5',

                // Legacy aliases mapped cleanly so any transitional utilities harmonize
                primary: '#17221B',
                accent: '#2D6A4F',
                highlight: '#B8E986',
                secondary: '#68736B',
                dark: '#F8F9F6',
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
                heading: ['var(--font-manrope)', 'Manrope', 'system-ui', '-apple-system', 'sans-serif'],
                mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
                '4xl': '2rem',
            },
            boxShadow: {
                'soft': '0 1px 2px rgba(23, 34, 27, 0.04), 0 8px 24px -12px rgba(23, 34, 27, 0.08)',
                'card': '0 1px 3px rgba(23, 34, 27, 0.04), 0 12px 32px -16px rgba(23, 34, 27, 0.1)',
                'elevated': '0 20px 50px -20px rgba(23, 34, 27, 0.16)',
            },
        },
    },
    plugins: [require("daisyui")],
    daisyui: {
        themes: ["light"],
        logs: false,
    },
};
