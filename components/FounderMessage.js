import { Quote } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/siteConfig';

export default function FounderMessage() {
    const { founder, location } = SITE_CONFIG;

    return (
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#F3F8EF] via-[#F9FBF7] to-[#E6F0DF] border border-[#D4E2CB] p-8 sm:p-11 lg:p-14 shadow-card">
            {/* Subtle architectural ambient glow & decorative quote watermark */}
            <div
                className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#CDE6B5]/45 blur-3xl pointer-events-none"
                aria-hidden="true"
            />
            <Quote
                className="hidden sm:block absolute top-8 right-10 w-20 h-20 text-forest/[0.06] pointer-events-none"
                aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Left: Portrait & Identity (Exact format, elevated framing) */}
                <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
                    <div className="relative w-36 h-40 sm:w-40 sm:h-44 rounded-[24px] overflow-hidden ring-4 ring-white border border-[#D4E2CB] bg-surface-muted shadow-elevated mb-5">
                        <img
                            src={founder.photo}
                            alt={`${founder.name}, ${founder.role} at Codiora Tech`}
                            width={160}
                            height={176}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top"
                            onError={(e) => {
                                e.currentTarget.src = founder.photoFallback;
                            }}
                        />
                    </div>

                    <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-[#0D1410]">
                        {founder.name}
                    </h3>
                    <span className="mt-2 inline-flex items-center px-3 py-1 rounded-full bg-forest text-lime-brand text-[11px] font-semibold uppercase tracking-[0.12em]">
                        {founder.role} · {SITE_CONFIG.name}
                    </span>
                </div>

                {/* Right: Founder's Note Quote (Exact copy, refined editorial typography) */}
                <div className="md:col-span-8 md:border-l md:border-[#D4E2CB] md:pl-9 lg:pl-11">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sage mb-4">
                        <span className="w-2 h-2 rounded-full bg-forest" aria-hidden="true" />
                        <span>Founder&apos;s Note</span>
                    </span>

                    <blockquote className="font-heading text-xl sm:text-2xl lg:text-[1.72rem] font-medium text-[#0D1410] leading-[1.35] tracking-[-0.02em]">
                        &ldquo;{founder.quote}&rdquo;
                    </blockquote>

                    <div className="mt-6 pt-5 border-t border-[#D4E2CB]/80 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                        <span className="font-medium text-forest">{SITE_CONFIG.name}</span>
                        <span>{location.short}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
