import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/MotionPrimitives';

/**
 * Full-width soft sage-green editorial CTA banner matching the bottom band
 * of the Truvista desktop & mobile design language, flowing flush into Footer.
 */
export default function CtaSection({
    eyebrow = 'Start a Project',
    title = 'Ready to turn your next idea into reliable software?',
    description = 'Tell us what you are building. Our engineering team in Dhaka will review your goals and propose a clear, practical technical path forward.',
    primaryLabel = 'Get Free Consultation',
    primaryHref = '/contact',
    secondaryLabel = 'Explore Our Work',
    secondaryHref = '/portfolio',
}) {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#536854] via-[#748B6E] to-[#BBD2AC] text-white">
            {/* Soft organic atmospheric diffusion matching Hero */}
            <div
                className="absolute -top-24 -left-24 w-[360px] h-[360px] rounded-full bg-[#243628]/45 blur-3xl pointer-events-none"
                aria-hidden="true"
            />
            <div
                className="absolute -bottom-24 -right-24 w-[400px] h-[400px] rounded-full bg-[#DCF0C8]/45 blur-3xl pointer-events-none"
                aria-hidden="true"
            />

            <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-24">
                <ScrollReveal y={26} duration={0.65} className="max-w-4xl">
                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.025em] leading-[1.12] text-white">
                        {eyebrow && (
                            <span className="inline-block text-xs sm:text-sm font-normal text-white/85 tracking-normal align-middle mr-4 sm:mr-6">
                                {eyebrow}
                            </span>
                        )}
                        <span>{title}</span>
                        <ArrowLeft
                            className="inline-block w-6 h-6 sm:w-8 sm:h-8 ml-2.5 text-white/90 stroke-[1.75] align-middle"
                            aria-hidden="true"
                        />
                    </h2>

                    {description && (
                        <p className="mt-5 text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
                            {description}
                        </p>
                    )}

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <Link
                            href={primaryHref}
                            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white hover:bg-[#CDE6B5] text-forest text-xs sm:text-sm font-semibold transition-colors shadow-soft"
                        >
                            {primaryLabel}
                        </Link>
                        {secondaryLabel && secondaryHref && (
                            <Link
                                href={secondaryHref}
                                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-forest/25 hover:bg-forest/40 text-white border border-white/35 backdrop-blur-sm text-xs sm:text-sm font-medium transition-colors"
                            >
                                {secondaryLabel}
                            </Link>
                        )}
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
