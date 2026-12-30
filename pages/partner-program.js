import { CheckCircle2 } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';

const MODELS = [
    {
        title: 'Referral Partner',
        summary: 'Introduce organizations that need custom software, AI integration, or cloud engineering.',
        points: [
            'Simple introduction and transparent scoping updates',
            'Written partnership agreement agreed prior to kickoff',
            'Zero technical management burden on your team',
        ],
    },
    {
        title: 'Delivery Partner',
        summary: 'Embed Codiora Tech engineers alongside your agency or consultancy on joint client builds.',
        points: [
            'Co-delivery or white-label collaboration under mutual NDA',
            'Direct technical communication and staging previews',
            'Full source ownership handed cleanly to the end client',
        ],
    },
    {
        title: 'Strategic Advisory',
        summary: 'Ongoing collaboration for consultancies regularly scoping web platforms and AI automation.',
        points: [
            'Joint discovery and architecture feasibility reviews',
            'Honest estimates and milestone breakdowns',
            'Long-term post-launch engineering continuity',
        ],
    },
];

export default function PartnerProgram() {
    return (
        <>
            <SEO
                title="Partner Program | Codiora Tech"
                description="Learn about Codiora Tech's referral, delivery, and strategic technical partner program."
                canonicalPath="/partner-program"
                breadcrumbs={[
                    { label: 'Partners', href: '/partners' },
                    { label: 'Partner Program', href: '/partner-program' },
                ]}
            />

            <PageHeader
                eyebrow="Partner Program"
                title="Structured collaboration built on mutual trust."
                description="Clear terms, direct engineering communication, and mutual NDA protection for agencies and advisors working with Codiora Tech."
                breadcrumbs={[
                    { label: 'Partners', href: '/partners' },
                    { label: 'Partner Program', href: '/partner-program' },
                ]}
                actions={
                    <Button href="/partner-apply" variant="primary" size="md" arrow>
                        Apply Now
                    </Button>
                }
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Collaboration Tiers"
                        title="Choose the structure that fits your practice."
                        className="mb-12"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {MODELS.map((model) => (
                            <div
                                key={model.title}
                                className="bg-white border border-line rounded-3xl p-7 shadow-soft flex flex-col justify-between"
                            >
                                <div>
                                    <h3 className="font-heading text-xl font-bold text-forest mb-2">
                                        {model.title}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed mb-6">
                                        {model.summary}
                                    </p>
                                    <ul className="space-y-3 mb-7">
                                        {model.points.map((pt) => (
                                            <li
                                                key={pt}
                                                className="flex items-start gap-2.5 text-sm text-ink-secondary"
                                            >
                                                <CheckCircle2
                                                    className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                                    aria-hidden="true"
                                                />
                                                <span>{pt}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <Button href="/partner-apply" variant="secondary" size="sm" arrow className="w-full">
                                    Discuss {model.title}
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CtaSection
                title="Ready to connect with our team?"
                description="Tell us about your organization and how you would like to collaborate."
                primaryLabel="Submit Partner Application"
                primaryHref="/partner-apply"
                secondaryLabel="Back to Partners"
                secondaryHref="/partners"
            />
        </>
    );
}
