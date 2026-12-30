import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Cloud, Code2, Cpu, Workflow } from 'lucide-react';

const HeroCanvas3D = dynamic(() => import('./HeroCanvas3D'), {
    ssr: false,
    loading: () => null,
});

const ARCHITECTURE_LAYERS = [
    {
        label: 'Software Systems',
        detail: 'Next.js · TypeScript · APIs',
        icon: Code2,
    },
    {
        label: 'AI Engineering',
        detail: 'LLMs · RAG · Evaluation',
        icon: Cpu,
    },
    {
        label: 'Automation',
        detail: 'Agents · Workflows · Data',
        icon: Workflow,
    },
    {
        label: 'Cloud Infrastructure',
        detail: 'Docker · AWS · CI/CD',
        icon: Cloud,
    },
];

/**
 * Refined technical engineering & AI visual composition for the Hero.
 * Always renders lightweight SVG + structured UI immediately for strong LCP,
 * and enhances with a restrained procedural Three.js wireframe only on
 * capable desktop devices without reduced-motion or save-data preferences.
 */
export default function HeroVisual() {
    const [enable3D, setEnable3D] = useState(false);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const wideEnough = window.innerWidth >= 1024;
        const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const saveData = Boolean(navigator.connection?.saveData);

        if (wideEnough && !reducedMotion && !saveData) {
            if ('requestIdleCallback' in window) {
                const id = window.requestIdleCallback(() => setEnable3D(true), { timeout: 1400 });
                return () => window.cancelIdleCallback(id);
            }
            const timer = setTimeout(() => setEnable3D(true), 700);
            return () => clearTimeout(timer);
        }
    }, []);

    return (
        <div className="relative rounded-3xl bg-white/[0.06] border border-white/15 backdrop-blur-md p-5 sm:p-6 overflow-hidden">
            {/* Top label strip */}
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-lime-brand" aria-hidden="true" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                        System Architecture Overview
                    </span>
                </div>
                <span className="text-[11px] font-mono text-lime-brand/90">
                    Dhaka · Global Delivery
                </span>
            </div>

            {/* Sculptural Centerpiece (SVG baseline + optional desktop 3D layer) */}
            <div className="relative h-52 sm:h-60 my-4 flex items-center justify-center">
                {/* Crisp geometric SVG fallback (always visible immediately; fades gently behind 3D) */}
                <svg
                    viewBox="0 0 320 220"
                    fill="none"
                    aria-hidden="true"
                    className={`w-full h-full max-w-[290px] transition-opacity duration-500 ${
                        enable3D ? 'opacity-25' : 'opacity-90'
                    }`}
                >
                    <circle cx="160" cy="110" r="78" stroke="rgba(220,229,220,0.28)" strokeWidth="1" />
                    <circle cx="160" cy="110" r="52" stroke="rgba(184,233,134,0.45)" strokeWidth="1.2" strokeDasharray="4 4" />
                    <polygon
                        points="160,44 218,78 218,142 160,176 102,142 102,78"
                        stroke="#B8E986"
                        strokeWidth="1.2"
                        fill="rgba(184,233,134,0.06)"
                    />
                    <polygon
                        points="160,68 196,110 160,152 124,110"
                        stroke="rgba(255,255,255,0.55)"
                        strokeWidth="1.2"
                        fill="rgba(255,255,255,0.05)"
                    />
                    <line x1="160" y1="20" x2="160" y2="200" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                    <line x1="56" y1="110" x2="264" y2="110" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                    <circle cx="160" cy="44" r="4" fill="#B8E986" />
                    <circle cx="218" cy="78" r="3.5" fill="#FFFFFF" />
                    <circle cx="218" cy="142" r="3.5" fill="#B8E986" />
                    <circle cx="160" cy="176" r="4" fill="#FFFFFF" />
                    <circle cx="102" cy="142" r="3.5" fill="#B8E986" />
                    <circle cx="102" cy="78" r="3.5" fill="#FFFFFF" />
                    <circle cx="160" cy="110" r="5" fill="#B8E986" />
                </svg>

                {enable3D && (
                    <div className="absolute inset-0">
                        <HeroCanvas3D />
                    </div>
                )}
            </div>

            {/* 4 Modular Engineering Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-white/10">
                {ARCHITECTURE_LAYERS.map((layer) => {
                    const Icon = layer.icon;
                    return (
                        <div
                            key={layer.label}
                            className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-forest-deep/60 border border-white/10"
                        >
                            <div className="w-8 h-8 rounded-xl bg-lime-brand/15 text-lime-brand flex items-center justify-center shrink-0">
                                <Icon className="w-4 h-4" aria-hidden="true" />
                            </div>
                            <div className="min-w-0">
                                <div className="text-xs font-semibold text-white truncate">
                                    {layer.label}
                                </div>
                                <div className="text-[11px] text-white/60 truncate">
                                    {layer.detail}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
