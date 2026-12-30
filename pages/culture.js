import { BookOpen, CheckCircle2, Code2, MessageSquare, ShieldCheck, Users } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import CtaSection from '@/components/ui/CtaSection';

const CULTURE_VALUES = [
    {
        icon: Code2,
        title: 'Craft & Readability',
        desc: 'We write code for the next engineer who will read it, favoring clear abstractions, consistent naming, and thorough reviews.',
    },
    {
        icon: BookOpen,
        title: 'Written Clarity',
        desc: 'Architecture decisions, API contracts, and sprint updates are documented concisely so alignment holds across time zones.',
    },
    {
        icon: ShieldCheck,
        title: 'Honest Scoping',
        desc: 'We surface technical trade-offs, risks, and realistic constraints early instead of making promises software cannot sustain.',
    },
    {
        icon: MessageSquare,
        title: 'Calm, Focused Execution',
        desc: 'We protect deep-work hours for complex engineering while keeping stakeholders continuously informed through staged previews.',
    },
    {
        icon: Users,
        title: 'Shared Accountability',
        desc: 'Design, frontend, backend, AI, and cloud choices are coordinated collaboratively rather than thrown over departmental walls.',
    },
    {
        icon: CheckCircle2,
        title: 'Continuous Learning',
        desc: 'Technology shifts rapidly, especially in AI. We test new approaches critically and adopt what proves reliable in production.',
    },
];

export default function Culture() {
    return (
        <>
            <SEO
                title="Engineering Culture | Codiora Tech"
                description="Explore the engineering values, written communication habits, and collaboration principles that shape how Codiora Tech builds software."
                canonicalPath="/culture"
                breadcrumbs={[{ label: 'Culture', href: '/culture' }]}
            />

            <PageHeader
                eyebrow="Culture"
                title="Calm focus, clear writing, and genuine engineering pride."
                description="Great software comes from teams that value clarity, honest feedback, and disciplined execution."
                breadcrumbs={[{ label: 'Culture', href: '/culture' }]}
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="How We Operate"
                        title="Six habits behind our day-to-day work."
                        className="mb-12"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {CULTURE_VALUES.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="bg-white border border-line rounded-3xl p-7 shadow-soft"
                                >
                                    <div className="w-11 h-11 rounded-2xl bg-lime-soft border border-lime-border text-forest flex items-center justify-center mb-5">
                                        <Icon className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <h3 className="font-heading text-xl font-bold text-forest mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <CtaSection
                title="Want to build with a team that values craft?"
                description="Explore open roles or start a project conversation with us."
                primaryLabel="Explore Careers"
                primaryHref="/careers"
                secondaryLabel="Start a Project"
                secondaryHref="/contact"
            />
        </>
    );
}
