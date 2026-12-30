import Breadcrumbs from '@/components/Breadcrumbs';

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
        <section
            className={`relative bg-canvas border-b border-line overflow-hidden ${
                compact ? 'pt-28 sm:pt-32 pb-12 sm:pb-14' : 'pt-28 sm:pt-36 pb-16 sm:pb-20'
            }`}
        >
            <div className="absolute inset-0 subtle-grid-bg opacity-60 pointer-events-none" aria-hidden="true" />
            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
                {breadcrumbs.length > 0 && (
                    <div className="mb-6">
                        <Breadcrumbs items={breadcrumbs} flush />
                    </div>
                )}

                <div className="max-w-4xl">
                    {eyebrow && (
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-line text-xs font-semibold uppercase tracking-[0.12em] text-sage mb-6">
                            <span className="w-1.5 h-1.5 rounded-full bg-forest" aria-hidden="true" />
                            <span>{eyebrow}</span>
                        </div>
                    )}

                    <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.08] text-forest">
                        {title}
                    </h1>

                    {description && (
                        <p className="mt-6 text-base sm:text-lg lg:text-xl text-ink-muted leading-relaxed max-w-3xl">
                            {description}
                        </p>
                    )}

                    {meta && <div className="mt-6 flex flex-wrap items-center gap-3">{meta}</div>}

                    {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}
                </div>
            </div>
        </section>
    );
}
