import { Layers, ShieldCheck, Users, Workflow } from 'lucide-react';

const FOCUS_LABELS = [
    'Custom Software Engineering',
    'Applied AI & Automation',
    'Cloud & Security Architecture',
    'Full Code & IP Ownership',
];

const DELIVERY_MODELS = [
    {
        title: 'End-to-end Solution Development',
        icon: ShieldCheck,
    },
    {
        title: 'Remote DevOps Team',
        icon: Users,
    },
    {
        title: 'Resource Augmentation',
        icon: Workflow,
    },
    {
        title: 'Managed Services',
        icon: Layers,
    },
];

/**
 * Static editorial capabilities bar (non-linked per request):
 * - Top row: bold engineering pillars above the hairline.
 * - Bottom row: larger 4-card delivery models grid matching the reference
 *   strictly in Codiora Tech's calm sage and forest palette.
 */
export default function TrustCapabilityStrip() {
    return (
        <section
            aria-label="Core engineering delivery models"
            className="bg-white border-b border-line"
        >
            {/* Upper Bold Text Row (Above Line) */}
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 sm:py-7">
                <div className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-8 lg:gap-x-10 gap-y-3">
                    {FOCUS_LABELS.map((label, idx) => (
                        <div key={label} className="inline-flex items-center">
                            <span className="font-heading text-[15px] sm:text-[17px] lg:text-[18px] font-bold tracking-[-0.02em] text-[#0D1410] whitespace-nowrap">
                                {label}
                            </span>
                            {idx < FOCUS_LABELS.length - 1 && (
                                <span
                                    aria-hidden="true"
                                    className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#9BB08E] ml-8 lg:ml-10 shrink-0"
                                />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Lower Larger 4-Card Delivery Models Row (Below Line, Non-Linked) */}
            <div className="border-t border-line/80 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {DELIVERY_MODELS.map((item) => {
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
            </div>
        </section>
    );
}
