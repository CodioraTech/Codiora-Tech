import Link from 'next/link';
import { StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';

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

const TRUST_GUARANTEES = [
    {
        title: 'Mutual NDA Protected',
        subtitle: 'Signed before technical scoping',
        href: '/nda',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                <path d="M12 2.5l7.5 3.2v6.1c0 4.6-3.1 8.5-7.5 9.7-4.4-1.2-7.5-5.1-7.5-9.7V5.7L12 2.5z" />
                <path d="M9 12.2l2 2 4.2-4.2" />
            </svg>
        ),
    },
    {
        title: '100% Code & IP Ownership',
        subtitle: 'Full repository & cloud control',
        href: '/standards',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                <rect x="4" y="10.5" width="16" height="10" rx="2.5" />
                <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
                <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
            </svg>
        ),
    },
    {
        title: 'Direct Senior Engineers',
        subtitle: 'Zero account-manager layers',
        href: '/about',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                <rect x="3" y="4" width="18" height="14" rx="2.5" />
                <polyline points="8 9.5 10.5 11.5 8 13.5" />
                <line x1="12.5" y1="13.5" x2="16" y2="13.5" />
                <line x1="8" y1="21" x2="16" y2="21" />
            </svg>
        ),
    },
    {
        title: 'Production-Grade Security',
        subtitle: 'WCAG AA & hardened APIs',
        href: '/platform',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M8.5 12.2l2.3 2.3 4.8-4.8" />
            </svg>
        ),
    },
];

function MarqueeItem({ item, duplicate = false }) {
    const content = (
        <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F7FAF5] border border-[#E3ECE0] hover:border-[#BDD1B4] hover:bg-[#EEF4E9] transition-colors">
            <span className="w-7 h-7 rounded-full bg-[#E5EFE0] text-forest flex items-center justify-center shrink-0">
                {item.icon}
            </span>
            <span className="font-heading text-xs sm:text-sm font-medium tracking-[-0.015em] text-[#17221B] whitespace-nowrap">
                {item.label}
            </span>
        </span>
    );

    if (duplicate) {
        return (
            <div aria-hidden="true" className="flex items-center shrink-0 pr-3 sm:pr-4">
                {content}
            </div>
        );
    }

    return (
        <div className="flex items-center shrink-0 pr-3 sm:pr-4">
            <Link href={item.href} className="focus-visible:rounded-full">
                {content}
            </Link>
        </div>
    );
}

export default function TrustCapabilityStrip() {
    return (
        <section
            aria-label="Core capabilities and client guarantees"
            className="bg-white border-b border-line"
        >
            {/* Row 1: Smooth Infinite Capability Marquee with Custom SVG Icons */}
            <div className="relative overflow-hidden py-5 sm:py-6 border-b border-line/70 editorial-marquee-group">
                {/* Soft Edge Fade Masks */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-white via-white/85 to-transparent z-10"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-white via-white/85 to-transparent z-10"
                />

                <div className="editorial-marquee-track">
                    <div className="flex items-center">
                        {CAPABILITY_ITEMS.map((item) => (
                            <MarqueeItem key={item.label} item={item} />
                        ))}
                    </div>
                    <div className="flex items-center" aria-hidden="true">
                        {CAPABILITY_ITEMS.map((item) => (
                            <MarqueeItem key={`dup-${item.label}`} item={item} duplicate />
                        ))}
                    </div>
                </div>
            </div>

            {/* Row 2: 4-Column Client Trust & Guarantee Pillars */}
            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-6 sm:py-7">
                <StaggerContainer
                    stagger={0.07}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-line"
                >
                    {TRUST_GUARANTEES.map((item, idx) => (
                        <StaggerItem
                            key={item.title}
                            y={12}
                            className={idx === 0 ? 'lg:pr-6' : idx === 3 ? 'lg:pl-6' : 'lg:px-6'}
                        >
                            <Link
                                href={item.href}
                                className="group flex items-center gap-3.5 rounded-2xl p-1 -m-1 transition-colors"
                            >
                                <span className="w-10 h-10 rounded-full bg-[#EEF4E9] border border-[#D8E5CE] text-forest group-hover:bg-forest group-hover:text-lime-brand group-hover:border-forest flex items-center justify-center shrink-0 transition-colors duration-200">
                                    {item.icon}
                                </span>
                                <div className="min-w-0">
                                    <p className="font-heading text-sm font-semibold tracking-[-0.015em] text-[#0D1410] group-hover:text-sage transition-colors leading-snug">
                                        {item.title}
                                    </p>
                                    <p className="text-xs text-ink-muted leading-snug mt-0.5">
                                        {item.subtitle}
                                    </p>
                                </div>
                            </Link>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    );
}
