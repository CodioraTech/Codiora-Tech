import Link from 'next/link';

const CAPABILITY_ITEMS = [
    {
        label: 'End-to-end Solution Development',
        href: '/services/software-development',
    },
    {
        label: 'Remote DevOps Team',
        href: '/services/devops-cloud',
    },
    {
        label: 'Resource Augmentation',
        href: '/services',
    },
    {
        label: 'Managed Services',
        href: '/services/cloud-engineering',
    },
];

// Repeat the 4-item set inside each animated segment so even ultrawide
// displays never see a gap or jump during infinite seamless scrolling.
const SEGMENT_ITEMS = [
    ...CAPABILITY_ITEMS,
    ...CAPABILITY_ITEMS,
    ...CAPABILITY_ITEMS,
];

function MarqueeItem({ item, isClone = false }) {
    const labelNode = (
        <span className="font-heading text-sm sm:text-[15.5px] font-medium tracking-[-0.015em] text-[#17221B]/85 hover:text-[#0D1410] transition-colors whitespace-nowrap">
            {item.label}
        </span>
    );

    const dot = (
        <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-[#9BB08E] shrink-0 mx-7 sm:mx-10"
        />
    );

    if (isClone) {
        return (
            <div aria-hidden="true" className="flex items-center shrink-0">
                {labelNode}
                {dot}
            </div>
        );
    }

    return (
        <div className="flex items-center shrink-0">
            <Link href={item.href} className="focus-visible:rounded">
                {labelNode}
            </Link>
            {dot}
        </div>
    );
}

export default function TrustCapabilityStrip() {
    return (
        <section
            aria-label="Core engineering delivery models"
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
                    {/* Primary Segment */}
                    <div className="editorial-marquee-segment">
                        {SEGMENT_ITEMS.map((item, idx) => (
                            <MarqueeItem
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
                            <MarqueeItem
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
