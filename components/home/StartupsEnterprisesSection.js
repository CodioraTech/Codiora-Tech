import Link from 'next/link';
import { Building2, ChevronRight, Rocket } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/MotionPrimitives';

const TRACKS = [
    {
        id: 'startups',
        title: 'For Startups',
        icon: Rocket,
        href: '/contact?service=software-development',
        points: [
            'Deploy modern tech stacks quickly & cost-efficiently',
            'Launch products & MVPs faster',
            'Scale applications cleanly as growth accelerates',
        ],
    },
    {
        id: 'enterprises',
        title: 'For Enterprises',
        icon: Building2,
        href: '/contact?service=ai-automation',
        points: [
            'Transform legacy systems into agile platforms',
            'Automate operations & maximize engineering ROI',
            'Accelerate speed to market with AI-ready architecture',
        ],
    },
];

/**
 * Full-width deep-forest partner band adapting the Startups-to-Enterprises
 * reference layout strictly to Codiora Tech's forest, sage, and lime palette.
 */
export default function StartupsEnterprisesSection() {
    return (
        <section className="py-12 sm:py-16 px-5 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                <ScrollReveal y={24}>
                    <div className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-gradient-to-br from-[#0A110D] via-[#17221B] to-[#273E2E] text-white px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 shadow-elevated">
                        {/* Subtle ambient sage/lime glow on the right */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#B8E986]/15 blur-3xl"
                        />

                        {/* Architectural geometric chevron lines echo on the right */}
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 600 500"
                            fill="none"
                            className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-30 hidden sm:block"
                        >
                            {Array.from({ length: 14 }).map((_, i) => {
                                const offset = i * 32;
                                return (
                                    <polyline
                                        key={i}
                                        points={`${20 + offset},0 ${250 + offset},250 ${20 + offset},500`}
                                        stroke={i > 7 ? '#B8E986' : '#7E9279'}
                                        strokeWidth={i > 9 ? '1.8' : '1.2'}
                                        strokeOpacity={0.22 + i * 0.04}
                                    />
                                );
                            })}
                        </svg>

                        <div className="relative z-10 max-w-3xl">
                            <h2 className="font-heading text-[2rem] sm:text-[2.75rem] lg:text-[3.15rem] font-semibold tracking-[-0.03em] leading-[1.12] text-white">
                                From Startups to Enterprises: Your Trusted Software Partner
                            </h2>

                            <p className="mt-5 text-sm sm:text-[15.5px] text-white/80 leading-[1.68] max-w-2xl">
                                Leverage our hands-on software and AI engineering expertise to build custom digital platforms that streamline operations, automate manual work, and grow cleanly around your unique business goals.
                            </p>

                            <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-12">
                                {TRACKS.map((track) => {
                                    const Icon = track.icon;
                                    return (
                                        <div key={track.id} className="flex flex-col items-start">
                                            <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 text-lime-brand flex items-center justify-center mb-4">
                                                <Icon className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                                            </div>

                                            <h3 className="font-heading text-xl sm:text-[1.45rem] font-semibold tracking-[-0.02em] text-white mb-5">
                                                {track.title}
                                            </h3>

                                            <ul className="space-y-3.5 mb-8">
                                                {track.points.map((point) => (
                                                    <li
                                                        key={point}
                                                        className="flex items-start gap-2.5 text-sm text-white/85 leading-[1.5]"
                                                    >
                                                        <span
                                                            className="w-5 h-5 rounded-full border border-white/50 text-lime-brand inline-flex items-center justify-center shrink-0 mt-0.5"
                                                            aria-hidden="true"
                                                        >
                                                            <ChevronRight className="w-3 h-3 stroke-[2.5]" />
                                                        </span>
                                                        <span>{point}</span>
                                                    </li>
                                                ))}
                                            </ul>

                                            <Link
                                                href={track.href}
                                                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-lime-brand hover:bg-[#CDE6B5] text-forest text-xs sm:text-sm font-semibold transition-colors shadow-soft mt-auto"
                                            >
                                                Get in Touch
                                            </Link>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
