import Link from 'next/link';

const CAPABILITY_ITEMS = [
    {
        label: 'Custom Software',
        href: '/services/software-development',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <polyline points="8 6 2 12 8 18" />
                <polyline points="16 6 22 12 16 18" />
                <line x1="14" y1="4" x2="10" y2="20" />
            </svg>
        ),
    },
    {
        label: 'Applied AI & LLMs',
        href: '/services/ai-engineering',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z" />
                <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" />
            </svg>
        ),
    },
    {
        label: 'RAG Pipelines',
        href: '/services/ai-engineering',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" />
                <path d="M4.5 5.5v6.5c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5V5.5" />
                <path d="M4.5 12v6.5c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5V12" />
            </svg>
        ),
    },
    {
        label: 'Workflow Automation',
        href: '/services/ai-automation',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <rect x="3" y="4" width="6" height="6" rx="1.5" />
                <rect x="15" y="14" width="6" height="6" rx="1.5" />
                <path d="M9 7h4a2 2 0 0 1 2 2v5" />
                <polyline points="12.5 11.5 15 14 17.5 11.5" />
            </svg>
        ),
    },
    {
        label: 'SaaS Architecture',
        href: '/services/enterprise-apps',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
                <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
                <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
                <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
            </svg>
        ),
    },
    {
        label: 'ERP & POS Systems',
        href: '/services/enterprise-apps',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <path d="M3 7.5L12 3l9 4.5-9 4.5-9-4.5z" />
                <path d="M3 12.5l9 4.5 9-4.5" />
                <path d="M3 17.5l9 4.5 9-4.5" />
            </svg>
        ),
    },
    {
        label: 'Cloud & DevOps',
        href: '/services/cloud-engineering',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <path d="M7.5 19h9.5a4.5 4.5 0 0 0 .9-8.9A6 6 0 0 0 6.3 8.4 4.2 4.2 0 0 0 7.5 19z" />
            </svg>
        ),
    },
    {
        label: 'Product UI/UX',
        href: '/services/immersive-ui-ux',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
        ),
    },
];

// Double the 8-item set inside each animated segment (~2700px wide) so even
// 2560px ultrawide displays never see a gap or jump during infinite looping.
const SEGMENT_ITEMS = [...CAPABILITY_ITEMS, ...CAPABILITY_ITEMS];

function MarqueePill({ item, isClone = false }) {
    const pill = (
        <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F7FAF5] border border-[#E3ECE0] hover:border-[#BDD1B4] hover:bg-[#EEF4E9] transition-colors">
            <span className="w-7 h-7 rounded-full bg-[#E5EFE0] text-forest flex items-center justify-center shrink-0">
                {item.icon}
            </span>
            <span className="font-heading text-xs sm:text-sm font-medium tracking-[-0.015em] text-[#17221B] whitespace-nowrap">
                {item.label}
            </span>
        </span>
    );

    if (isClone) {
        return (
            <div aria-hidden="true" className="flex items-center shrink-0 pr-3.5 sm:pr-4">
                {pill}
            </div>
        );
    }

    return (
        <div className="flex items-center shrink-0 pr-3.5 sm:pr-4">
            <Link href={item.href} className="focus-visible:rounded-full">
                {pill}
            </Link>
        </div>
    );
}

export default function TrustCapabilityStrip() {
    return (
        <section
            aria-label="Core engineering capabilities"
            className="bg-white border-b border-line"
        >
            <div className="relative overflow-hidden py-6 sm:py-7 editorial-marquee-group">
                {/* Soft Edge Fade Masks */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-white via-white/90 to-transparent z-10"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-white via-white/90 to-transparent z-10"
                />

                <div className="editorial-marquee-viewport">
                    {/* Primary Segment (first 8 focusable links + 8 visual repeats for wide screens) */}
                    <div className="editorial-marquee-segment">
                        {SEGMENT_ITEMS.map((item, idx) => (
                            <MarqueePill
                                key={`seg1-${idx}-${item.label}`}
                                item={item}
                                isClone={idx >= CAPABILITY_ITEMS.length}
                            />
                        ))}
                    </div>

                    {/* Seamless Infinite Loop Clone Segment */}
                    <div
                        className="editorial-marquee-segment editorial-marquee-segment-clone"
                        aria-hidden="true"
                    >
                        {SEGMENT_ITEMS.map((item, idx) => (
                            <MarqueePill
                                key={`seg2-${idx}-${item.label}`}
                                item={item}
                                isClone
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
