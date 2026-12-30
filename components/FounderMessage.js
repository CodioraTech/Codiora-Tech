import { SITE_CONFIG } from '@/lib/siteConfig';

export default function FounderMessage() {
    const { founder } = SITE_CONFIG;

    return (
        <div className="bg-white border border-line rounded-3xl p-8 sm:p-12 shadow-soft">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-4 flex flex-col items-center md:items-start">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden border border-line bg-surface-muted shadow-soft mb-4">
                        <img
                            src={founder.photo}
                            alt={`${founder.name}, ${founder.role} at Codiora Tech`}
                            width={128}
                            height={128}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top"
                            onError={(e) => {
                                e.currentTarget.src = founder.photoFallback;
                            }}
                        />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-forest">
                        {founder.name}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-sage mt-1">
                        {founder.role} · {SITE_CONFIG.name}
                    </p>
                </div>

                <div className="md:col-span-8">
                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-sage mb-3">
                        Founder&apos;s Note
                    </span>
                    <blockquote className="font-heading text-xl sm:text-2xl font-semibold text-forest leading-snug tracking-[-0.015em]">
                        &ldquo;{founder.quote}&rdquo;
                    </blockquote>
                </div>
            </div>
        </div>
    );
}
