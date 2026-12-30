import Link from 'next/link';
import { ScrollReveal } from '@/components/ui/MotionPrimitives';

/**
 * Centered atmospheric dark-forest rounded CTA card with a luminous top-horizon
 * sage glow, pure white pill primary CTA, and generous whitespace matching the
 * Graphy-inspired editorial reference tuned to Codiora Tech's palette.
 */
export default function CtaSection({
    eyebrow = 'Start a Project',
    title = 'Ready to turn your next idea into reliable software?',
    description = 'Tell us what you are building. Our engineering team in Dhaka will review your goals and propose a clear, practical technical path forward.',
    primaryLabel = 'Start a Project',
    primaryHref = '/contact',
    secondaryLabel = 'Explore Our Work',
    secondaryHref = '/portfolio',
}) {
    return (
        <section className="bg-white pt-10 sm:pt-14 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-[#0A110D] text-white px-6 py-16 sm:px-14 sm:py-24 shadow-elevated text-center">
                    {/* Top-center luminous horizon glow matching reference in Codiora sage palette */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background:
                                'radial-gradient(ellipse 85% 58% at 50% -12%, rgba(235, 245, 228, 0.74) 0%, rgba(146, 171, 138, 0.34) 38%, rgba(10, 17, 13, 0) 74%)',
                        }}
                        aria-hidden="true"
                    />
                    <div
                        className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[520px] h-40 rounded-full bg-[#B8E986]/10 blur-3xl pointer-events-none"
                        aria-hidden="true"
                    />

                    <ScrollReveal y={24} duration={0.65} className="relative z-10 max-w-2xl mx-auto">
                        {eyebrow && (
                            <span className="inline-block text-xs sm:text-sm font-medium tracking-wide text-[#D5E8C7] mb-4">
                                {eyebrow}
                            </span>
                        )}

                        <h2 className="font-heading text-3xl sm:text-4xl lg:text-[3.1rem] font-medium tracking-[-0.03em] leading-[1.12] text-white">
                            {title}
                        </h2>

                        {description && (
                            <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed max-w-xl mx-auto">
                                {description}
                            </p>
                        )}

                        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                            <Link
                                href={primaryHref}
                                className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-white hover:bg-[#D5E8C7] text-[#0D1410] text-xs sm:text-sm font-semibold transition-colors shadow-soft"
                            >
                                {primaryLabel}
                            </Link>
                            {secondaryLabel && secondaryHref && (
                                <Link
                                    href={secondaryHref}
                                    className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-sm text-xs sm:text-sm font-medium transition-colors"
                                >
                                    {secondaryLabel}
                                </Link>
                            )}
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
