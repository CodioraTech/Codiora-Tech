export default function ProcessTimeline({ steps = [], columns = 4 }) {
    const gridClass =
        columns === 3
            ? 'grid-cols-1 md:grid-cols-3'
            : columns === 7
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

    return (
        <div className={`grid ${gridClass} gap-5`}>
            {steps.map((step, index) => (
                <div
                    key={step.number || step.title || index}
                    className="group relative bg-white border border-line rounded-3xl p-6 sm:p-7 hover:border-forest/25 hover:shadow-card transition-all duration-300 flex flex-col justify-between"
                >
                    <div>
                        <div className="flex items-center justify-between mb-6">
                            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-muted border border-line font-heading font-bold text-xs text-forest group-hover:bg-lime-brand group-hover:border-lime-brand transition-colors">
                                {step.number || String(index + 1).padStart(2, '0')}
                            </span>
                            {step.tag && (
                                <span className="text-[11px] font-medium text-ink-muted uppercase tracking-wider">
                                    {step.tag}
                                </span>
                            )}
                        </div>

                        <h3 className="font-heading text-lg sm:text-xl font-bold text-forest mb-2.5">
                            {step.title}
                        </h3>
                        <p className="text-sm text-ink-muted leading-relaxed">
                            {step.description || step.desc}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
}
