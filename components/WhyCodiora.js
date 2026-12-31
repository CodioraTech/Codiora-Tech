import { CheckCircle2, Code2, Cpu, Layers, MessageSquare, ShieldCheck, TrendingUp } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';

const PILLARS = [
    {
        icon: Code2,
        title: 'Engineering-First Execution',
        desc: 'Architectural decisions are driven by system reliability, clean data modeling, and readability rather than short-lived trends.',
    },
    {
        icon: Layers,
        title: 'Business-Aligned Scoping',
        desc: 'We break requirements into meaningful milestones tied to real product and operational goals rather than unnecessary scope.',
    },
    {
        icon: Cpu,
        title: 'Pragmatic AI Architecture',
        desc: 'We choose deterministic code when it fits best and apply LLMs, RAG, and automation where they create verifiable operational leverage.',
    },
    {
        icon: ShieldCheck,
        title: 'Security & Accessibility Built In',
        desc: 'Server-side validation, rate limiting, environment secret hygiene, and WCAG-conscious UI patterns are standard practices.',
    },
    {
        icon: MessageSquare,
        title: 'Transparent Collaboration',
        desc: 'Work directly with the engineers writing your code, supported by written technical notes and live staging previews.',
    },
    {
        icon: TrendingUp,
        title: 'Built for Long-Term Value',
        desc: 'Standard open-source frameworks, clean documentation, and full repository ownership protect your investment long after launch.',
    },
];

export default function WhyCodiora() {
    return (
        <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-y border-line">
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    eyebrow="Engineering Differentiators"
                    title="Six fundamentals that set our engineering apart."
                    description="Clear technical standards designed for businesses that value dependable software over exaggerated marketing claims."
                    className="mb-12 sm:mb-14"
                />

                <StaggerContainer stagger={0.07} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {PILLARS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <StaggerItem key={item.title} y={20}>
                                <div className="h-full bg-white border border-line rounded-[24px] p-7 sm:p-8 shadow-soft hover:border-forest/25 hover:shadow-card transition-all">
                                    <div className="w-12 h-12 rounded-full bg-[#9BB08E] text-white flex items-center justify-center mb-6">
                                        <Icon className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-[#0D1410] mb-2.5">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>
                                </div>
                            </StaggerItem>
                        );
                    })}
                </StaggerContainer>

                <div className="mt-10 bg-white border border-line rounded-[24px] p-7 sm:p-9 shadow-soft">
                    <h3 className="font-heading text-lg sm:text-xl font-medium tracking-[-0.02em] text-[#0D1410] mb-5">
                        Included in every standard build
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            'Full Git repository & source ownership',
                            'Responsive desktop & mobile verification',
                            'Environment & deployment documentation',
                            'Mutual NDA available before discovery',
                        ].map((item) => (
                            <div key={item} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                                <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
