export default function SectionHeader({
    eyebrow,
    title,
    description,
    align = 'left',
    action,
    dark = false,
    className = '',
}) {
    const isCenter = align === 'center';

    return (
        <div
            className={`flex flex-col ${
                isCenter
                    ? 'items-center text-center max-w-3xl mx-auto'
                    : 'lg:flex-row lg:items-end lg:justify-between gap-6'
            } ${className}`}
        >
            <div className={isCenter ? 'w-full' : 'max-w-2xl'}>
                {eyebrow && (
                    <div
                        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] mb-4 ${
                            dark ? 'text-lime-brand' : 'text-sage'
                        }`}
                    >
                        <span
                            className={`w-1.5 h-1.5 rounded-full ${
                                dark ? 'bg-lime-brand' : 'bg-forest'
                            }`}
                            aria-hidden="true"
                        />
                        <span>{eyebrow}</span>
                    </div>
                )}

                <h2
                    className={`font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.12] ${
                        dark ? 'text-white' : 'text-forest'
                    }`}
                >
                    {title}
                </h2>

                {description && (
                    <p
                        className={`mt-4 text-base sm:text-lg leading-relaxed ${
                            dark ? 'text-white/75' : 'text-ink-muted'
                        } ${isCenter ? 'max-w-2xl mx-auto' : 'max-w-xl'}`}
                    >
                        {description}
                    </p>
                )}
            </div>

            {action && !isCenter && <div className="shrink-0">{action}</div>}
            {action && isCenter && <div className="mt-6">{action}</div>}
        </div>
    );
}
