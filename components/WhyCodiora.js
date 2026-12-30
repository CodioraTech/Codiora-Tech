import { CheckCircle2, Code2, Cpu, Layers, MessageSquare, ShieldCheck, TrendingUp } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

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
        desc: 'Work directly with the engineers writing your code, supported by written technical notes and staging previews.',
    },
    {
        icon: TrendingUp,
        title: 'Built for Long-Term Value',
        desc: 'Standard open-source frameworks, clean documentation, and full repository ownership protect your investment long after launch.',
    },
];

export default function WhyCodiora() {
    return (
        <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    eyebrow="Engineering Differentiators"
                    title="What sets our approach apart."
                    description="Clear engineering standards designed for businesses that value dependable software over exaggerated marketing promises."
                    className="mb-12"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {PILLARS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.title}
                                className="bg-white border border-line rounded-3xl p-7 shadow-soft hover:border-forest/25 hover:shadow-card transition-all"
                            >
                                <div className="w-11 h-11 rounded-2xl bg-lime-soft border border-lime-border text-forest flex items-center justify-center mb-5">
                                    <Icon className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <h3 className="font-heading text-xl font-bold text-forest mb-2.5">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-12 bg-white border border-line rounded-3xl p-7 sm:p-9">
                    <h3 className="font-heading text-xl font-bold text-forest mb-5">
                        Included in every standard build
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            'Full Git repository & source ownership',
                            'Responsive desktop & mobile testing',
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
