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

/**
 * Unified Truvista-aligned service card with circular sage icon badge,
 * airy rounded surface, capability chips, and circular dark "+" action row.
 */
export default function ServiceCard({
    service,
    variant = 'editorial', // 'editorial' | 'bento'
    featured = false,
}) {
    if (!service) return null;

    const Icon = ICON_MAP[service.iconKey] || Code2;
    const isDark = variant === 'bento' && featured;
    const capabilities = (service.capabilities || service.features || []).slice(0, 4);

    return (
        <Link
            href={`/services/${service.slug}`}
            className={`group relative flex flex-col justify-between rounded-[24px] p-7 sm:p-8 border transition-all duration-300 overflow-hidden ${
                isDark
                    ? 'bg-forest text-white border-forest-soft hover:border-lime-brand/40 shadow-card'
                    : 'bg-[#F4F6F1] text-forest border-line hover:bg-white hover:border-forest/25 hover:shadow-card'
            }`}
        >
            <div>
                <div className="flex items-center justify-between gap-4 mb-7">
                    <div
                        className={`w-11 h-11 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${
                            isDark
                                ? 'bg-lime-brand text-forest'
                                : 'bg-[#879E7B] text-white'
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

                <h3
                    className={`font-heading text-2xl sm:text-[1.6rem] font-medium tracking-[-0.02em] leading-snug mb-3 ${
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

                {capabilities.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-7">
                        {capabilities.map((cap) => (
                            <TechBadge
                                key={cap}
                                variant={isDark ? 'dark' : 'white'}
                            >
                                {cap}
                            </TechBadge>
                        ))}
                    </div>
                )}
            </div>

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
                                : 'bg-forest text-white group-hover:bg-sage'
                        }`}
                    >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className={isDark ? 'text-white' : 'text-forest'}>
                        Read More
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
