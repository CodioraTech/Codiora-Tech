import { CheckCircle2, Handshake, Layers, ShieldCheck } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';

const TRACKS = [
    {
        icon: Layers,
        title: 'Agency Delivery Collaboration',
        desc: 'Partner with our software and AI engineers when your design, marketing, or advisory agency needs dependable full-stack or AI engineering execution.',
    },
    {
        icon: Handshake,
        title: 'Client Referral Partnerships',
        desc: 'Introduce businesses looking for custom software, LLM integration, workflow automation, or cloud infrastructure with transparent communication throughout.',
    },
    {
        icon: ShieldCheck,
        title: 'Technical Advisory Support',
        desc: 'Collaborate on architecture reviews, feasibility scoping, and technical due diligence for mutual clients.',
    },
];

export default function Partners() {
    return (
        <>
            <SEO
                title="Partnerships | Codiora Tech"
                description="Collaborate with Codiora Tech through agency delivery partnerships, referrals, and technical advisory engagements."
                canonicalPath="/partners"
                breadcrumbs={[{ label: 'Partners', href: '/partners' }]}
            />

            <PageHeader
                eyebrow="Partnerships"
                title="Partner with an engineering team you can stand behind."
                description="We collaborate with digital agencies, independent consultants, and technology advisors who want a reliable software and AI engineering partner."
                breadcrumbs={[{ label: 'Partners', href: '/partners' }]}
                actions={
                    <>
                        <Button href="/partner-apply" variant="primary" size="md" arrow>
                            Apply to Partner
                        </Button>
                        <Button href="/partner-program" variant="secondary" size="md">
                            Partner Program Overview
                        </Button>
                    </>
                }
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto space-y-16">
                    <div>
                        <SectionHeader
                            eyebrow="Collaboration Tracks"
                            title="Flexible ways to collaborate."
                            className="mb-10"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {TRACKS.map((track) => {
                                const Icon = track.icon;
                                return (
                                    <div
                                        key={track.title}
                                        className="bg-white border border-line rounded-3xl p-7 shadow-soft"
                                    >
                                        <div className="w-11 h-11 rounded-2xl bg-lime-soft border border-lime-border text-forest flex items-center justify-center mb-5">
                                            <Icon className="w-5 h-5" aria-hidden="true" />
                                        </div>
                                        <h3 className="font-heading text-xl font-bold text-forest mb-2">
                                            {track.title}
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-relaxed">
                                            {track.desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="bg-white border border-line rounded-3xl p-8 sm:p-10 shadow-soft">
                        <h2 className="font-heading text-2xl font-bold text-forest mb-5">
                            Partnership principles
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                            {[
                                'Mutual NDA & clear non-solicitation commitments',
                                'Transparent scoping before quoting your client',
                                'Clean repository and documentation standards',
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

            <CtaSection
                title="Interested in exploring a partnership?"
                description="Share a short overview of your agency or practice and we will follow up directly."
                primaryLabel="Submit Partner Inquiry"
                primaryHref="/partner-apply"
                secondaryLabel="Contact Us"
                secondaryHref="/contact"
            />
        </>
    );
}
