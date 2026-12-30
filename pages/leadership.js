import { CheckCircle2 } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import FounderMessage from '@/components/FounderMessage';
import CtaSection from '@/components/ui/CtaSection';

const LEADERSHIP_PRINCIPLES = [
    {
        title: 'Technical Clarity Over Hype',
        desc: 'Architectural decisions are explained in plain language, including trade-offs, maintenance impact, and cost implications.',
    },
    {
        title: 'Hands-On Architecture Review',
        desc: 'Leadership stays closely involved in scoping, code quality, security practices, and final release readiness.',
    },
    {
        title: 'Sustainable Delivery Cadence',
        desc: 'Predictable milestones, clean pull requests, and realistic commitments lead to stronger software than rushed deadlines.',
    },
    {
        title: 'Respect for Client Ownership',
        desc: 'Every repository, cloud account, and architecture guide is structured for transparent long-term client ownership.',
    },
];

export default function Leadership() {
    return (
        <>
            <SEO
                title="Leadership & Principles | Codiora Tech"
                description="Learn about Codiora Tech's founder-led technical leadership and engineering governance principles."
                canonicalPath="/leadership"
                breadcrumbs={[{ label: 'Leadership', href: '/leadership' }]}
            />

            <PageHeader
                eyebrow="Leadership"
                title="Hands-on engineering leadership focused on long-term quality."
                description="Codiora Tech is founder-led from Dhaka, Bangladesh, prioritizing clear technical ownership and dependable execution on every engagement."
                breadcrumbs={[{ label: 'Leadership', href: '/leadership' }]}
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto space-y-20">
                    <div className="max-w-5xl mx-auto">
                        <FounderMessage />
                    </div>

                    <div>
                        <SectionHeader
                            eyebrow="Governance"
                            title="Principles guiding every client engagement."
                            className="mb-10"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {LEADERSHIP_PRINCIPLES.map((item) => (
                                <div
                                    key={item.title}
                                    className="bg-white border border-line rounded-3xl p-7 shadow-soft flex items-start gap-4"
                                >
                                    <CheckCircle2
                                        className="w-5 h-5 text-sage shrink-0 mt-0.5"
                                        aria-hidden="true"
                                    />
                                    <div>
                                        <h3 className="font-heading text-lg font-bold text-forest mb-1.5">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <CtaSection
                title="Want to discuss your architecture directly with our leadership?"
                description="Reach out via our Contact page to schedule a discovery conversation."
                primaryLabel="Start a Conversation"
                primaryHref="/contact"
                secondaryLabel="About Codiora Tech"
                secondaryHref="/about"
            />
        </>
    );
}
