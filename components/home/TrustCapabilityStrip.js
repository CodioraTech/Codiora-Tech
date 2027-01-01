import { Code2, Cpu, KeyRound, ShieldCheck } from 'lucide-react';

const CAPABILITY_CARDS = [
    {
        title: 'Custom Software Engineering',
        icon: Code2,
    },
    {
        title: 'Applied AI & Automation',
        icon: Cpu,
    },
    {
        title: 'Cloud & Security Architecture',
        icon: ShieldCheck,
    },
    {
        title: 'Full Code & IP Ownership',
        icon: KeyRound,
    },
];

/**
 * Clean 4-card non-linked engineering capabilities strip in Codiora Tech's
 * calm sage and forest palette.
 */
export default function TrustCapabilityStrip() {
    return (
        <section
            aria-label="Core engineering capabilities"
            className="bg-[#FAFBF8] border-b border-line"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {CAPABILITY_CARDS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.title}
                                className="rounded-2xl bg-[#F2F6EF] border border-[#DDE7D7] p-6 sm:p-7 flex flex-col justify-between min-h-[148px] sm:min-h-[164px]"
                            >
                                <div className="w-11 h-11 rounded-xl bg-white border border-[#D4E2CC] text-forest flex items-center justify-center mb-6 shadow-[0_2px_8px_rgba(23,34,27,0.04)]">
                                    <Icon className="w-5 h-5 stroke-[1.9]" aria-hidden="true" />
                                </div>
                                <h3 className="font-heading text-[1.05rem] sm:text-[1.15rem] font-semibold tracking-[-0.02em] leading-snug text-[#0D1410]">
                                    {item.title}
                                </h3>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
