import Button from './Button';

export default function CtaSection({
    eyebrow = 'Start a Conversation',
    title = 'Have an idea worth building?',
    description = "Let's turn your next big idea into a reliable digital product.",
    primaryLabel = "Let's Talk",
    primaryHref = '/contact',
    secondaryLabel = 'Explore Our Work',
    secondaryHref = '/portfolio',
}) {
    return (
        <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="relative overflow-hidden rounded-[2rem] bg-forest text-white px-7 py-14 sm:px-14 sm:py-20 border border-forest-soft shadow-elevated">
                    <div className="absolute inset-0 dark-grid-bg pointer-events-none" aria-hidden="true" />
                    <div
                        className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-lime-brand/15 blur-3xl pointer-events-none"
                        aria-hidden="true"
                    />
                    <div
                        className="absolute -left-24 -bottom-24 w-72 h-72 rounded-full bg-sage/20 blur-3xl pointer-events-none"
                        aria-hidden="true"
                    />

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
                        <div className="max-w-2xl">
                            {eyebrow && (
                                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-lime-brand text-xs font-semibold uppercase tracking-[0.14em] mb-6">
                                    <span className="w-1.5 h-1.5 rounded-full bg-lime-brand" aria-hidden="true" />
                                    {eyebrow}
                                </span>
                            )}
                            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.1] text-white">
                                {title}
                            </h2>
                            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-xl">
                                {description}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 shrink-0">
                            <Button href={primaryHref} variant="lime" size="lg" arrow>
                                {primaryLabel}
                            </Button>
                            {secondaryLabel && secondaryHref && (
                                <Button href={secondaryHref} variant="ghost-dark" size="lg">
                                    {secondaryLabel}
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
