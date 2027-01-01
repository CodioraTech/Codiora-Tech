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

export default function TrustCapabilityStrip() {
    return (
        <section
            aria-label="Core engineering delivery models"
            className="bg-white border-b border-line"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-7 sm:py-8">
                <div className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-8 lg:gap-x-10 gap-y-3">
                    {CAPABILITY_ITEMS.map((item, idx) => (
                        <div key={item.label} className="inline-flex items-center">
                            <Link
                                href={item.href}
                                className="font-heading text-[15px] sm:text-[17px] lg:text-[18px] font-bold tracking-[-0.02em] text-[#0D1410] hover:text-sage transition-colors whitespace-nowrap focus-visible:rounded"
                            >
                                {item.label}
                            </Link>
                            {idx < CAPABILITY_ITEMS.length - 1 && (
                                <span
                                    aria-hidden="true"
                                    className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#9BB08E] ml-8 lg:ml-10 shrink-0"
                                />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
