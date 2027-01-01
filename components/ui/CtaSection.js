import Link from 'next/link';
import { ArrowLeft, ArrowUp } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/MotionPrimitives';

/**
 * Full-width editorial olive-sage gradient CTA banner matching the Truvista
 * reference: soft matte sage-to-sunlit-pale-green sweep, inline eyebrow,
 * left-aligned white Manrope headline with inline left arrow, concise body
 * paragraph, and crisp solid white pill CTA.
 */
export default function CtaSection({
    eyebrow = 'Work Showcase',
    title = 'Ready to Take Your Business to the Next Level with Powerful IT Solutions?',
    description = 'With years of hands-on experience in SaaS development, cloud architecture, and enterprise IT services, we empower businesses to adapt to changing technologies, scale operations seamlessly, and thrive in an increasingly competitive digital world.',
    primaryLabel = 'Get a Free Consultation',
    primaryHref = '/contact',
    secondaryLabel = '',
    secondaryHref = '',
    showArrow = true,
}) {
    const titleWords = typeof title === 'string' ? title.trim().split(/\s+/) : [];
    const lastWord = titleWords.length > 0 ? titleWords.pop() : '';
    const leadingTitle = titleWords.join(' ');

    const scrollToTop = () => {
        if (typeof window === 'undefined') return;
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    };

    return (
        <section className="relative bg-white pt-6 sm:pt-8 pb-4 sm:pb-6">
            <div
                className="relative overflow-hidden w-full text-white py-16 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-10"
                style={{
                    background:
                        'linear-gradient(112deg, #62735E 0%, #74856F 34%, #95A88E 63%, #C4D6B8 85%, #DDEBD2 100%)',
                }}
            >
                {/* Soft sunlit pale-sage glow diffusing across the right & bottom-right */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            'radial-gradient(circle at 86% 84%, rgba(236, 245, 228, 0.82) 0%, rgba(214, 229, 202, 0.36) 36%, rgba(214, 229, 202, 0) 68%)',
                    }}
                    aria-hidden="true"
                />
                {/* Subtle depth anchoring top-left behind white copy for crisp WCAG AA legibility */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            'radial-gradient(ellipse 62% 88% at 18% 45%, rgba(62, 77, 60, 0.42) 0%, rgba(62, 77, 60, 0) 72%)',
                    }}
                    aria-hidden="true"
                />

                <div className="relative z-10 max-w-7xl mx-auto">
                    <ScrollReveal y={22} duration={0.6} className="max-w-[820px]">
                        <h2 className="font-heading text-[2rem] sm:text-[2.85rem] lg:text-[3.55rem] font-normal sm:font-medium tracking-[-0.025em] leading-[1.12] text-white">
                            {eyebrow && (
                                <span className="inline-block text-xs sm:text-[15px] font-normal text-white/95 tracking-normal align-middle mr-5 sm:mr-8">
                                    {eyebrow}
                                </span>
                            )}
                            {leadingTitle ? <span>{leadingTitle} </span> : null}
                            <span className="whitespace-nowrap">
                                {lastWord}
                                {showArrow && (
                                    <ArrowLeft
                                        className="inline-block w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-white stroke-[1.5] ml-3 sm:ml-4 align-middle"
                                        aria-hidden="true"
                                    />
                                )}
                            </span>
                        </h2>

                        {description && (
                            <p className="mt-6 sm:mt-7 text-sm sm:text-[15.5px] text-white/95 leading-[1.68] max-w-[590px] font-normal">
                                {description}
                            </p>
                        )}

                        <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5">
                            <Link
                                href={primaryHref}
                                className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 rounded-full bg-white hover:bg-[#EAF4E2] text-[#0D1410] text-xs sm:text-sm font-semibold transition-colors shadow-soft"
                            >
                                {primaryLabel}
                            </Link>
                            {secondaryLabel && secondaryHref && (
                                <Link
                                    href={secondaryHref}
                                    className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 rounded-full bg-forest/20 hover:bg-forest/35 text-white border border-white/55 backdrop-blur-sm text-xs sm:text-sm font-medium transition-colors"
                                >
                                    {secondaryLabel}
                                </Link>
                            )}
                            <button
                                type="button"
                                onClick={scrollToTop}
                                aria-label="Scroll back to top"
                                title="Back to top"
                                className="w-12 h-12 rounded-full border border-white/75 bg-white/15 hover:bg-white text-white hover:text-[#0D1410] inline-flex items-center justify-center transition-all duration-200 backdrop-blur-sm shrink-0"
                            >
                                <ArrowUp className="w-5 h-5 stroke-[1.9]" aria-hidden="true" />
                            </button>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
