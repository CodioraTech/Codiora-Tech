import Link from 'next/link';
import { ArrowRight, Cloud, Code2, Cpu, Layers, Plus, Workflow } from 'lucide-react';
import TechBadge from './TechBadge';

const ICON_MAP = {
    code: Code2,
    cpu: Cpu,
    workflow: Workflow,
    cloud: Cloud,
    design: Layers,
};

function ServiceGeometricAccent({ iconKey, dark = false }) {
    const stroke = dark ? 'rgba(184, 233, 134, 0.35)' : 'rgba(23, 34, 27, 0.12)';
    const dot = dark ? '#B8E986' : '#4E6355';

    if (iconKey === 'cpu') {
        return (
            <svg viewBox="0 0 180 120" fill="none" className="w-full h-full" aria-hidden="true">
                <circle cx="90" cy="60" r="36" stroke={stroke} strokeWidth="1.2" />
                <circle cx="90" cy="60" r="18" stroke={stroke} strokeWidth="1.2" strokeDasharray="4 4" />
                <line x1="24" y1="60" x2="156" y2="60" stroke={stroke} strokeWidth="1" />
                <line x1="90" y1="12" x2="90" y2="108" stroke={stroke} strokeWidth="1" />
                <circle cx="90" cy="60" r="4.5" fill={dot} />
                <circle cx="54" cy="60" r="3.5" fill={dot} />
                <circle cx="126" cy="60" r="3.5" fill={dot} />
                <circle cx="90" cy="24" r="3.5" fill={dot} />
                <circle cx="90" cy="96" r="3.5" fill={dot} />
            </svg>
        );
    }

    if (iconKey === 'workflow') {
        return (
            <svg viewBox="0 0 180 120" fill="none" className="w-full h-full" aria-hidden="true">
                <rect x="20" y="24" width="42" height="24" rx="8" stroke={stroke} strokeWidth="1.2" />
                <rect x="118" y="24" width="42" height="24" rx="8" stroke={stroke} strokeWidth="1.2" />
                <rect x="69" y="72" width="42" height="24" rx="8" stroke={stroke} strokeWidth="1.2" />
                <path d="M62 36H118M41 48V84H69M139 48V84H111" stroke={stroke} strokeWidth="1.2" />
                <circle cx="41" cy="36" r="3.5" fill={dot} />
                <circle cx="139" cy="36" r="3.5" fill={dot} />
                <circle cx="90" cy="84" r="4" fill={dot} />
            </svg>
        );
    }

    if (iconKey === 'cloud') {
        return (
            <svg viewBox="0 0 180 120" fill="none" className="w-full h-full" aria-hidden="true">
                <rect x="28" y="22" width="124" height="22" rx="6" stroke={stroke} strokeWidth="1.2" />
                <rect x="28" y="52" width="124" height="22" rx="6" stroke={stroke} strokeWidth="1.2" />
                <rect x="28" y="82" width="124" height="22" rx="6" stroke={stroke} strokeWidth="1.2" />
                <circle cx="42" cy="33" r="3" fill={dot} />
                <circle cx="42" cy="63" r="3" fill={dot} />
                <circle cx="42" cy="93" r="3" fill={dot} />
                <line x1="56" y1="33" x2="112" y2="33" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="56" y1="63" x2="134" y2="63" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="56" y1="93" x2="96" y2="93" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 180 120" fill="none" className="w-full h-full" aria-hidden="true">
            <rect x="24" y="18" width="132" height="84" rx="12" stroke={stroke} strokeWidth="1.2" />
            <line x1="24" y1="38" x2="156" y2="38" stroke={stroke} strokeWidth="1" />
            <circle cx="38" cy="28" r="2.5" fill={dot} />
            <circle cx="48" cy="28" r="2.5" fill={stroke} />
            <path d="M52 60L42 70L52 80" stroke={dot} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M74 60L84 70L74 80" stroke={dot} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="66" y1="56" x2="60" y2="84" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
            <line x1="100" y1="62" x2="140" y2="62" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="100" y1="74" x2="128" y2="74" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}

/**
 * Editorial + Bento hybrid service card inspired by both visual references.
 */
export default function ServiceCard({
    service,
    variant = 'editorial', // 'editorial' | 'bento'
    featured = false,
}) {
    if (!service) return null;

    const Icon = ICON_MAP[service.iconKey] || Code2;
    const isDark = variant === 'bento' && featured;
    const isSage = variant === 'bento' && service.visualTheme === 'sage';
    const capabilities = (service.capabilities || service.features || []).slice(0, 4);

    return (
        <Link
            href={`/services/${service.slug}`}
            className={`group relative flex flex-col justify-between rounded-3xl p-7 sm:p-8 border transition-all duration-300 overflow-hidden ${
                isDark
                    ? 'bg-forest text-white border-forest-soft hover:border-lime-brand/40 shadow-card'
                    : isSage
                    ? 'bg-sage-subtle text-forest border-sage-light hover:border-forest/25 hover:shadow-card'
                    : 'bg-white text-forest border-line hover:border-forest/25 hover:shadow-card'
            }`}
        >
            {/* Top Row: Icon Badge + Number + Geometric Visual */}
            <div>
                <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                        <div
                            className={`w-11 h-11 rounded-full flex items-center justify-center border transition-colors ${
                                isDark
                                    ? 'bg-white/10 border-white/15 text-lime-brand'
                                    : 'bg-lime-soft border-lime-border text-forest group-hover:bg-lime-brand'
                            }`}
                        >
                            <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        {service.number && (
                            <span
                                className={`font-heading text-xs font-bold tracking-[0.16em] uppercase ${
                                    isDark ? 'text-lime-brand' : 'text-sage'
                                }`}
                            >
                                {service.number}
                            </span>
                        )}
                    </div>

                    <div className="w-28 h-20 opacity-85 group-hover:opacity-100 transition-opacity shrink-0">
                        <ServiceGeometricAccent iconKey={service.iconKey} dark={isDark} />
                    </div>
                </div>

                {/* Heading & Summary */}
                <h3
                    className={`font-heading text-2xl sm:text-[1.65rem] font-bold tracking-[-0.02em] leading-snug mb-3 ${
                        isDark ? 'text-white' : 'text-forest'
                    }`}
                >
                    {service.title}
                </h3>

                <p
                    className={`text-sm sm:text-[15px] leading-relaxed mb-6 ${
                        isDark ? 'text-white/75' : 'text-ink-muted'
                    }`}
                >
                    {service.summary || service.description}
                </p>

                {/* Capability Pills (Reference 2 bento detail) */}
                {capabilities.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-7">
                        {capabilities.map((cap) => (
                            <TechBadge
                                key={cap}
                                variant={isDark ? 'dark' : isSage ? 'white' : 'light'}
                            >
                                {cap}
                            </TechBadge>
                        ))}
                    </div>
                )}
            </div>

            {/* Footer Action Row (Reference 1 circular icon + clean label) */}
            <div
                className={`pt-5 border-t flex items-center justify-between ${
                    isDark ? 'border-white/10' : 'border-line'
                }`}
            >
                <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                    <span
                        className={`w-7 h-7 rounded-full inline-flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                            isDark
                                ? 'bg-lime-brand text-forest'
                                : 'bg-forest text-white'
                        }`}
                    >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className={isDark ? 'text-white' : 'text-forest'}>
                        Explore Service
                    </span>
                </span>

                <ArrowRight
                    className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 ${
                        isDark ? 'text-lime-brand' : 'text-ink-muted group-hover:text-forest'
                    }`}
                    aria-hidden="true"
                />
            </div>
        </Link>
    );
}
