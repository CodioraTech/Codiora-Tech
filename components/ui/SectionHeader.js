import { ScrollReveal } from '@/components/ui/MotionPrimitives';

/**
 * Editorial section header aligned with the homepage's clean 2-column split
 * rhythm (inline muted label + bold Manrope heading on the left, concise copy
 * or action cleanly aligned on the right) and centered editorial layout.
 */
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

    if (isCenter) {
        return (
            <ScrollReveal
                y={22}
                className={`text-center max-w-2xl mx-auto ${className}`}
            >
                <h2
                    className={`font-heading text-[2rem] sm:text-[2.75rem] lg:text-[3.2rem] font-medium tracking-[-0.03em] leading-[1.12] ${
                        dark ? 'text-white' : 'text-[#0D1410]'
                    }`}
                >
                    {eyebrow && (
                        <span
                            className={`inline-block text-xs sm:text-[15px] font-normal tracking-normal align-middle mr-3.5 sm:mr-5 ${
                                dark ? 'text-lime-brand/90' : 'text-ink-muted'
                            }`}
                        >
                            {eyebrow}
                        </span>
                    )}
                    {title}
                </h2>

                {description && (
                    <p
                        className={`mt-4 text-sm sm:text-[15px] leading-[1.68] max-w-xl mx-auto ${
                            dark ? 'text-white/75' : 'text-ink-muted'
                        }`}
                    >
                        {description}
                    </p>
                )}

                {action && <div className="mt-6 flex justify-center">{action}</div>}
            </ScrollReveal>
        );
    }

    const hasRightColumn = Boolean(description || action);

    return (
        <ScrollReveal
            y={22}
            className={`grid grid-cols-1 ${
                hasRightColumn ? 'lg:grid-cols-12 gap-5 lg:gap-12 items-end' : ''
            } ${className}`}
        >
            <div className={hasRightColumn ? 'lg:col-span-7' : 'max-w-3xl'}>
                <h2
                    className={`font-heading text-[2rem] sm:text-[2.7rem] lg:text-[3.1rem] font-medium tracking-[-0.03em] leading-[1.12] ${
                        dark ? 'text-white' : 'text-[#0D1410]'
                    }`}
                >
                    {eyebrow && (
                        <span
                            className={`inline-block text-xs sm:text-[15px] font-normal tracking-normal align-middle mr-5 sm:mr-9 ${
                                dark ? 'text-lime-brand/90' : 'text-ink-muted'
                            }`}
                        >
                            {eyebrow}
                        </span>
                    )}
                    {title}
                </h2>
            </div>

            {hasRightColumn && (
                <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:text-left">
                    {description && (
                        <p
                            className={`text-sm sm:text-[15px] leading-[1.68] max-w-md ${
                                dark ? 'text-white/75' : 'text-ink-muted'
                            }`}
                        >
                            {description}
                        </p>
                    )}
                    {action && <div className={description ? 'mt-5' : ''}>{action}</div>}
                </div>
            )}
        </ScrollReveal>
    );
}
