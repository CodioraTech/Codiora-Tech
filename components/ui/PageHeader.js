import Breadcrumbs from '@/components/Breadcrumbs';
import { ScrollReveal } from '@/components/ui/MotionPrimitives';

/**
 * Cohesive Truvista-inspired inner-page header with framed soft-sage tint,
 * crisp Manrope typography, generous whitespace, and full WCAG contrast for
 * all passed actions, breadcrumbs, and badges on both desktop and mobile.
 */
export default function PageHeader({
    eyebrow,
    title,
    description,
    breadcrumbs = [],
    actions,
    meta,
    compact = false,
}) {
    return (
        <section className="bg-white pt-24 sm:pt-28 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div
                    className={`relative overflow-hidden rounded-[26px] sm:rounded-[32px] bg-gradient-to-br from-[#EEF4E9] via-[#F6F9F3] to-[#E2EDD9] border border-[#D8E5CE] ${
                        compact
                            ? 'px-6 py-10 sm:px-10 sm:py-12 lg:px-14'
                            : 'px-6 py-12 sm:px-11 sm:py-16 lg:px-14 lg:py-20'
                    }`}
                >
                    <div
                        className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#CDE6B5]/40 blur-3xl pointer-events-none"
                        aria-hidden="true"
                    />

                    <div className="relative z-10">
                        {breadcrumbs.length > 0 && (
                            <div className="mb-6">
                                <Breadcrumbs items={breadcrumbs} flush />
                            </div>
                        )}

                        <ScrollReveal y={20} duration={0.55} className="max-w-4xl">
                            {eyebrow && (
                                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-line text-xs font-semibold uppercase tracking-[0.12em] text-sage mb-5 shadow-sm">
                                    <span className="w-1.5 h-1.5 rounded-full bg-forest" aria-hidden="true" />
                                    <span>{eyebrow}</span>
                                </div>
                            )}

                            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-[-0.03em] leading-[1.08] text-forest">
                                {title}
                            </h1>

                            {description && (
                                <p className="mt-5 text-sm sm:text-base lg:text-lg text-ink-muted leading-relaxed max-w-3xl">
                                    {description}
                                </p>
                            )}

                            {meta && <div className="mt-6 flex flex-wrap items-center gap-2.5">{meta}</div>}

                            {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
                        </ScrollReveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
