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
                <h2
                    className={`font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.025em] leading-[1.12] ${
                        dark ? 'text-white' : 'text-forest'
                    }`}
                >
                    {eyebrow && (
                        <span
                            className={`inline-block text-xs sm:text-sm font-normal tracking-normal align-middle ${
                                isCenter ? 'mr-3.5' : 'mr-4 sm:mr-6'
                            } ${dark ? 'text-lime-brand/90' : 'text-ink-muted'}`}
                        >
                            {eyebrow}
                        </span>
                    )}
                    {title}
                </h2>

                {description && (
                    <p
                        className={`mt-4 text-sm sm:text-base leading-relaxed ${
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
